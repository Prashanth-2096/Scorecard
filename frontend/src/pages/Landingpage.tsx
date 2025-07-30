import React, {useState} from "react";
import Navbar from "../components/Navbar";
import SideBar from "../components/Sidebar";
import Extrenship from "../components/Externship";
import Phase0 from "../components/Phase0";
import './Landingpage.css';
import { ErrorBoundary } from 'react-error-boundary';


function ErrorFallback({ error }: { error: Error }) {
  return <div>Something went wrong: {error.message}</div>;
}


const LandingPage: React.FC= () =>{
    const [selectedPage, setSelectedPage] = useState("Extrenship");

    const renderContent = () => {
        switch (selectedPage) {
        case "Extrenship":
            return <Extrenship/>;
        case "Phase0":
            return <Phase0/>;
        default:
            return <div>Select a section</div>;
        }
    };
    return (
        <div className="landingpage">
                <Navbar/>
                <div className="main-componenet">
                    <ErrorBoundary FallbackComponent={ErrorFallback}>
                        <SideBar onSelectItem={setSelectedPage} />
                    </ErrorBoundary>
                    <div className="content-area">{renderContent()}</div>
                </div>
        </div>


    );
}

export default LandingPage;