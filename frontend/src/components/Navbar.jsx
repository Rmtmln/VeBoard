import { Link } from "react-router";
import {Info, PlusIcon} from "lucide-react";

const Navbar = ({ appsTheme, setAppTheme}) => {


  const hanldeTheme = () => {
    if (appsTheme === 'valentine') {
      setAppTheme('business');
    } else {
      setAppTheme('valentine');
    }
  }

  return <header className="bg-base-300 border-b border-base-content/10">

    <div className="mx-auto max-w-6xl p-4">
        <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-red-600 font-mono tracking-tighter">
                VEboard
            </h1>

            <div className="flex items-center gap-4">
              <Link to={"/Create"} className="btn btn-primary">
              <PlusIcon className="size-5"/>
              <span>New Note</span>
              </Link> 
            </div>

            <div className="">
              <Link to={"/About"} className="btn btn-primary ">
              <Info className="size-5"/>
              <span>About</span>
              </Link>
            </div>

            <div className="">
              <button onClick={hanldeTheme} className="btn btn-sm btn-primary">
                Set Theme {appsTheme === 'valentine' ? 'Dark' : 'Light'}
              </button>
            </div>

        </div>
    </div>

  </header>
};

export default Navbar
