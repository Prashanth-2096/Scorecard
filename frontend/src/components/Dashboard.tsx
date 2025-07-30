import React, { useEffect, useState, useCallback } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { ColDef, GridReadyEvent, SelectionChangedEvent } from 'ag-grid-community';
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
import * as XLSX from 'xlsx';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-quartz.css';
import './Dashboard.css';

ModuleRegistry.registerModules([ AllCommunityModule ]);


interface Report {
  Emp_ID: string;
  Employee_Name: string;
  Email_ID: string;
  Punctuality: number;
  Team_Work_Collaboration: number;
  Communication: number;
  Flexibility_Adaptability: number;
  Technical_Skills_1: number;
  Technical_Skills_2: number;
  Feedback: string;
}

export default function Dashboard() {
  const [traineeData, setTraineeData] = useState<Report[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [gridApi, setGridApi] = useState<any | null>(null);


  const parseNumber = (value: any) => {
    const parsed = typeof value === 'string' ? parseFloat(value) : Number(value);
    return isNaN(parsed) ? 0 : parsed;
  };

  const formatScore = (value: number) => {
    if (value == null || isNaN(value)) return 'N/A';
    return value.toFixed(1);
  };

  const columnDefs: ColDef[] = [
    { field: 'Emp_ID', headerName: 'Employee ID', pinned: 'left' },
    { field: 'Employee_Name', headerName: 'Employee Name', pinned: 'left', width: 250 },
    { field: 'Punctuality', headerName: 'Punctuality', valueFormatter: params => formatScore(params.value) },
    { field: 'Team_Work_Collaboration', headerName: 'Team Work', valueFormatter: params => formatScore(params.value) },
    { field: 'Communication', headerName: 'Communication', valueFormatter: params => formatScore(params.value) },
    { field: 'Flexibility_Adaptability', headerName: 'Flexibility', valueFormatter: params => formatScore(params.value) },
    { field: 'Technical_Skills_1', headerName: 'Technical Skills 1', valueFormatter: params => formatScore(params.value) },
    { field: 'Technical_Skills_2', headerName: 'Technical Skills 2', valueFormatter: params => formatScore(params.value) },
    {
      field: 'Feedback',
      headerName: 'Feedback',
    //   cellRenderer: params => {
    //     const value = params.value;
    //     return value && value.length > 50
    //       ? <span title={value}>{value.substring(0, 50)}...</span>
    //       : value;
    //   }
    },
  ];

  const defaultColDef: ColDef = {
    sortable: true,
    resizable: true,
    flex: 1,
    filter: true,
  };

  const fetchData = useCallback(() => {
    setIsLoading(true);
    setErrorMessage('');

    fetch('http://localhost:5000/Trainees/interns')
      .then(res => res.json())
      .then((data: Report[]) => {
        if (Array.isArray(data)) {
          const processed = data.map(item => ({
            Emp_ID: item.Emp_ID || '',
            Employee_Name: item.Employee_Name || '',
            Email_ID: item.Email_ID || '',
            Punctuality: parseNumber(item.Punctuality),
            Team_Work_Collaboration: parseNumber(item.Team_Work_Collaboration),
            Communication: parseNumber(item.Communication),
            Flexibility_Adaptability: parseNumber(item.Flexibility_Adaptability),
            Technical_Skills_1: parseNumber(item.Technical_Skills_1),
            Technical_Skills_2: parseNumber(item.Technical_Skills_2),
            Feedback: item.Feedback || ''
          }));
          setTraineeData(processed);
        } else {
          setErrorMessage('Invalid data format received from server');
        }
        setIsLoading(false);
      })
      .catch(error => {
        console.error('Error fetching data:', error);
        setErrorMessage('Failed to load data. Please try again.');
        setIsLoading(false);
      });
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const onGridReady = (params: GridReadyEvent) => {
    setGridApi(params.api);
    params.api.sizeColumnsToFit();
  };

  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(traineeData);
    const workbook = { Sheets: { 'Trainee Report': worksheet }, SheetNames: ['Trainee Report'] };
    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });

    // saveAs(dataBlob, 'Trainee_Report.xlsx');
  };

  return (
    <div className="table-container">
      <div className="table-header">
        <h2>Trainee Report Dashboard</h2>
        <div className="table-actions">
          <button className="export-btn" onClick={exportToExcel} disabled={!traineeData.length}>Export to Excel</button>
          <button className="refresh-btn" onClick={fetchData}>Refresh Data</button>
        </div>
      </div>

      {isLoading && (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading trainee data...</p>
        </div>
      )}

      {errorMessage && (
        <div className="error-container">
          <p className="error-message">{errorMessage}</p>
          <button className="retry-btn" onClick={fetchData}>Retry</button>
        </div>
      )}

      {!isLoading && !errorMessage && traineeData.length > 0 && (
        <div className="ag-theme-quartz" style={{ width: '100%', height: '500px' }}>
          <AgGridReact
            rowData={traineeData}
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
            onGridReady={onGridReady}
            rowSelection="multiple"
            onSelectionChanged={(event: SelectionChangedEvent) => {
              const selectedRows = event.api.getSelectedRows();
              console.log('Selected rows:', selectedRows);
            }}
          />
        </div>
      )}

      {!isLoading && !errorMessage && traineeData.length === 0 && (
        <div className="no-data-container">
          <p>No trainee data available</p>
          <button className="retry-btn" onClick={fetchData}>Load Data</button>
        </div>
      )}
    </div>
  );
}
