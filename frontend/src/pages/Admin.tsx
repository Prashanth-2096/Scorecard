import React, {useState} from "react";
import './Admin.css'
import Navbar from "../components/Navbar";
import WeekUpdateUploader from "../components/weekupdate";
import BatchUpdateUploader from "../components/Batchupdate";

const Admin: React.FC= () =>{
    const [activeView, setActiveView] = useState<'none' | 'add' | 'edit'>('none');

    const showAddView = () => setActiveView('add');
    const showEditView = () => setActiveView('edit');

    return (
        <>
            <Navbar/>
            <div className="admin-portal">
                <h2>Admin Portal</h2>
                <div className="admin-actions">
                <button onClick={showAddView}>Add Batch data</button>
                <button onClick={showEditView}>Add week data</button>
                </div>
                {activeView === 'add' && <AddBatch/>}
                {activeView === 'edit' && <EditBatch/>}
            </div>


        </>
    );
}

export default Admin;

function AddBatch(){
    return (
        <div className="batch-form">
            <BatchUpdateUploader/>
        </div>
    );
}

function EditBatch(){
    return (
        <div className="batch-form">
            <WeekUpdateUploader/>
            {/* <h3>Edit Trainee Details</h3>
            <select>Select Batch:
                <option value="batch 1">Batch 1</option>
                <option value="batch 2">Batch 2</option>
                <option value="batch 3">Batch 3</option>
            </select>
            <label htmlFor="">Trainee ID: <input type="text" /></label>
            <label htmlFor="">Trainee Name: <input type="text" /></label>
            <label htmlFor="">Python Test1: <input type="number" /></label>
            <label htmlFor="">Python Test2: <input type="number" /></label>
            <label htmlFor="">Python Test3: <input type="number" /></label>
            <label htmlFor="">SQL Test1: <input type="number" /></label>
            <label htmlFor="">SQL Test2: <input type="number" /></label>
            <label htmlFor="">SQL Test3: <input type="number" max={50} /></label> */}
        </div>
    );
}