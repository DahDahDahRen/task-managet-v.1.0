import NavLists from "./NavLists";
import NavItem from "./NavItem";
import NavFooter from "./NavFooter";
import NavLogo from "./NavLogo";
import { IconOverView, IconTasks, IconNewTask } from "../icon/Icon";

export default function Sidebar() {
  //* Navigation item content
  const navListItem = [
    { id: 1, text: "overview", icon: <IconOverView />, status: true },
    { id: 2, text: "tasks", icon: <IconTasks />, status: false },
    { id: 3, text: "new task", icon: <IconNewTask />, status: false },
  ];

  return (
    // Navigation component
    <nav className="sidebar-container bl-r-1">
      <div className="sidebar-content">
        <div className="content">
          <NavLogo />

          <div className="sidebar-nav-list">
            <NavLists>
              {navListItem.map((navItem) => (
                <NavItem key={navItem.id} status={navItem.status}>
                  <span>{navItem.icon}</span>
                  <span>
                    {navItem.text.charAt(0).toUpperCase() +
                      navItem.text.slice(1)}
                  </span>
                </NavItem>
              ))}
            </NavLists>
          </div>
        </div>

        <div className="content">
          <NavFooter />
        </div>
      </div>
    </nav>
  );
}
