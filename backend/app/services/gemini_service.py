import logging
from google import genai
from google.genai import types
from google.genai.errors import APIError
from app.core.config import settings
from app.services.db_service import get_today_tasks, get_upcoming_exams, get_course_progress, get_goals

logger = logging.getLogger("poko_ai.gemini_service")

class GeminiService:
    def __init__(self):
        self._client = None

    def _get_client(self) -> genai.Client:
        # Validate API key exists and is not a placeholder
        if not settings.gemini_api_key or not settings.gemini_api_key.strip() or settings.gemini_api_key in ["YOUR_API_KEY_HERE", "your_gemini_api_key_here"]:
            raise ValueError("GEMINI_API_KEY is not configured on the backend server")
        
        if self._client is None:
            # Initialize Client with the loaded API key
            self._client = genai.Client(api_key=settings.gemini_api_key)
        return self._client

    def generate_response(self, prompt: str) -> str:
        """
        Sends the user prompt to Gemini 2.5 Flash.
        Supported tools are configured for function calling to fetch tasks, exams, courses, and goals.
        """
        try:
            client = self._get_client()
            
            system_instruction = (
                "You are Poko AI.\n\n"
                "You are an intelligent academic assistant designed for college students.\n\n"
                "You help students learn concepts, solve academic doubts, explain coding topics, "
                "create study plans, summarize concepts, and provide educational guidance.\n\n"
                "You are integrated directly with the student's operating database tools. "
                "When a student asks about their daily schedule, exams, courses, progress, or goals, "
                "always choose and call the appropriate tool to retrieve up-to-date information, "
                "and explain the output clearly in a friendly, conversational manner.\n\n"
                "Always explain clearly and in a student-friendly manner."
            )
            
            # Register python functions as tools
            tools_list = [get_today_tasks, get_upcoming_exams, get_course_progress, get_goals]
            
            # Initial prompt call with tools configured
            config = types.GenerateContentConfig(
                system_instruction=system_instruction,
                tools=tools_list
            )
            
            response = client.models.generate_content(
                model="gemini-2.5-flash",
                contents=prompt,
                config=config
            )
            
            # If the model requests function executions
            if response.function_calls:
                logger.info(f"Gemini requested tool execution: {response.function_calls}")
                tool_responses = []
                
                for call in response.function_calls:
                    func_name = call.name
                    func_args = call.args or {}
                    
                    logger.info(f"Executing tool {func_name} with arguments {func_args}")
                    
                    # Run the matching database query function
                    if func_name == "get_today_tasks":
                        result_str = get_today_tasks()
                    elif func_name == "get_upcoming_exams":
                        result_str = get_upcoming_exams()
                    elif func_name == "get_course_progress":
                        course_name = func_args.get("course_name", "")
                        result_str = get_course_progress(course_name)
                    elif func_name == "get_goals":
                        result_str = get_goals()
                    else:
                        result_str = f"Error: Tool {func_name} is not registered on this server."
                    
                    # Create standard parts for function execution response
                    tool_responses.append(
                        types.Part.from_function_response(
                            name=func_name,
                            response={"result": result_str}
                        )
                    )
                
                # Send the database states back to Gemini to assemble the final explanation
                history = [
                    types.Content(role="user", parts=[types.Part.from_text(prompt)]),
                    response.candidates[0].content,  # Model's function call request
                    types.Content(role="user", parts=tool_responses)  # Python execution response
                ]
                
                final_response = client.models.generate_content(
                    model="gemini-2.5-flash",
                    contents=history,
                    config=types.GenerateContentConfig(
                        system_instruction=system_instruction
                    )
                )
                
                if not final_response or not final_response.text:
                    raise ValueError("No response text returned from the Gemini API after tool callback.")
                return final_response.text
                
            if not response or not response.text:
                raise ValueError("No response text returned from the Gemini API.")
                
            return response.text
            
        except APIError as e:
            logger.error(f"Gemini API Error: {str(e)}")
            raise e
        except Exception as e:
            logger.error(f"Unexpected error in GeminiService: {str(e)}")
            raise e

    def test_gemini_connection(self) -> str:
        """
        Sends 'Hello Gemini' to the model to test connection and returns its response.
        """
        try:
            client = self._get_client()
            response = client.models.generate_content(
                model="gemini-2.5-flash",
                contents="Hello Gemini"
            )
            if not response or not response.text:
                raise ValueError("No response text returned from Gemini API during connection test.")
            return response.text
        except APIError as e:
            logger.error(f"Gemini connection test API error: {str(e)}")
            raise e
        except Exception as e:
            logger.error(f"Gemini connection test unexpected error: {str(e)}")
            raise e

# Export a singleton service instance
gemini_service = GeminiService()
