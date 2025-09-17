import { Link } from "react-router-dom";

type SidebarProps = {
  isActive: string;
};

export default function Sidebar ({isActive}: SidebarProps){
    return(
        <div className="flex">
            {/* <!-- Sidebar --> */}
            <div className="w-100 h-screen bg-dark text-light p-6 space-y-8 ">
                {/* <!-- Logo --> */}
                <h2 className="text-2xl font-montserrat text-primary">My App</h2>

                {/* <!-- Main Navigation --> */}
                <nav className="space-y-3">
                <Link to={'/'}> <p className={`block py-2 px-4 rounded-lg hover:bg-primary hover:text-dark ${isActive=='dashboard'&&"bg-muted"}`}> Dashboard</p></Link>
                <Link to={'/analytics'}> <p className={`block py-2 px-4 rounded-lg hover:bg-primary hover:text-dark ${isActive=='analytics'&&"bg-muted"}`}> Analytics</p></Link>
                <Link to={'/projects'}> <p className={`block py-2 px-4 rounded-lg hover:bg-primary hover:text-dark ${isActive=='products'&&"bg-muted"}`}> Projects</p></Link>
                <Link to={'/tasks'}> <p className={`block py-2 px-4 rounded-lg hover:bg-primary hover:text-dark ${isActive=='tasks'&&"bg-muted"}`}> Tasks</p></Link>
                <Link to={'/team'}> <p className={`block py-2 px-4 rounded-lg hover:bg-primary hover:text-dark ${isActive=='team'&&"bg-muted"}`}> Team</p></Link>
                </nav>

                {/* <!-- Management --> */}
                <div>
                <h3 className="text-sm uppercase text-muted mb-2 font-roboto">Management</h3>
                <nav className="space-y-3">
                    <a className="block py-2 px-4 rounded-lg hover:bg-primary hover:text-dark"> Settings</a>
                    <a className="block py-2 px-4 rounded-lg hover:bg-primary hover:text-dark"> Notifications</a>
                    <a className="block py-2 px-4 rounded-lg hover:bg-primary hover:text-dark"> Billing</a>
                </nav>
                </div>

                {/* <!-- Support --> */}
                <div>
                <h3 className="text-sm uppercase text-muted mb-2 font-roboto">Support</h3>
                <nav className="space-y-3">
                    <a className="block py-2 px-4 rounded-lg hover:bg-primary hover:text-dark"> Help Center</a>
                    <a className="block py-2 px-4 rounded-lg hover:bg-primary hover:text-dark"> Contact</a>
                    <a className="block py-2 px-4 rounded-lg hover:bg-primary hover:text-dark"> Terms & Policy</a>
                </nav>
                </div>

                {/* <!-- Profile --> */}
                <div className="mt-auto border-t border-muted pt-4">
                <Link to={'/profile'}> <p className={`block py-2 px-4 rounded-lg hover:bg-primary hover:text-dark ${isActive=='profile'&&"bg-muted"}`}> My Profile</p></Link>
                <p className="block py-2 px-4 rounded-lg hover:bg-primary hover:text-dark"> Logout</p>
                </div>
            </div>

            
        </div>

    )
}