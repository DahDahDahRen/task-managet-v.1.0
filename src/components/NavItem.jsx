export default function NavItem({ children, status }) {
  return (
    <li className={!status ? "nav-item" : "nav-item active-nav-item"}>
      {children}
    </li>
  );
}
