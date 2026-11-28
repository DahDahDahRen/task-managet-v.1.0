import { IconPlus } from "../icon/Icon";

export default function MainHeader() {
  return (
    <header className="main-content-header">
      <div>
        <p className="main-content-heading">Overview</p>
        <p className="main-content-subheading">Friday, November 27, 2026</p>
      </div>

      <div>
        <button className="main-content-button">
          <span>
            <IconPlus />
          </span>
          New Task
        </button>
      </div>
    </header>
  );
}
