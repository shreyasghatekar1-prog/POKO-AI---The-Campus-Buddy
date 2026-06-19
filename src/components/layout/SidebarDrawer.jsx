export default function SidebarDrawer({ open, onClose, children, className = '' }) {
  return (
    <>
      {open && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/60 lg:hidden cursor-default"
          aria-label="Close menu"
          onClick={onClose}
        />
      )}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 w-64 max-w-[85vw] flex flex-col
          transition-transform duration-200 ease-out
          lg:static lg:z-auto lg:max-w-none lg:translate-x-0 lg:flex-shrink-0
          ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          ${className}
        `}
      >
        {children}
      </aside>
    </>
  );
}
