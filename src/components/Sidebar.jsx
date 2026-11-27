import SideBarIcon from "./SideBarIcon";

export default function Sidebar() {
  return (
    <nav className="sidebar-container bl-r-1">
      <div className="sidebar-content">
        <div className="content">
          <div className="sidebar-content-style p-b-32">
            <SideBarIcon />
            <p className="sidebar-heading">Simple Tasks v1.0</p>
          </div>

          <div className="sidebar-nav-list">Nav List</div>
        </div>

        <div className="content">
          <div className="sidebar-content-style f-justify-space-between p-t-16 bl-t-1">
            <p className="sidebar-footer-text">simple_tasks</p>
            <p className="sidebar-footer-text">1.0v</p>
          </div>
        </div>
      </div>
    </nav>
  );
}
