import React, { useEffect, useState } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { ColDef, ColGroupDef, themeQuartz } from 'ag-grid-community';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-quartz.css';
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
import './Externship.css';


ModuleRegistry.registerModules([ AllCommunityModule ]);

interface WeekAssessment {
  Curiosity: string;
  Resilience: string;
  Initiative: string;
  Accountability: string;
  Analytical_Thinking: string;
  Situational_Awareness: string;
  Effective_Communication: string;
  Problem_Solving_Skills: string;
}

export interface TraineeData {
  Trainee_ID: string;
  Name: string;
  Batch: number;
  SQL_1: number;
  SQL_2: number;
  SQL_3: number;
  Python_1: number;
  Python_2: number;
  Python_3: number;
  Week_1: WeekAssessment;
  Week_2: WeekAssessment;
  Week_3: WeekAssessment;
  Week_4: WeekAssessment;
  SQL_Overall_Score?: number;
  Python_Overall_Score?: number;
}


const batches = ['Batch 1', 'Batch 2', 'Batch 3'];

const customIcons = {
  filter: `<i class="fa fa-search" style="font-size: 14px;"></i>`,
};

const Externship: React.FC = () => {
  const [rowData, setRowData] = useState<TraineeData[]>([]);
  const [selectedBatch, setSelectedBatch] = useState('Batch 1');
  const renderBatchContent = (batch: string) => {
    let filteredData: TraineeData[] = [];
    switch (batch) {
      case 'Batch 1':
        filteredData = rowData.filter(row => row.Batch === 1);
        break;
      case 'Batch 2':
        filteredData = rowData.filter(row => row.Batch === 2);
        break;
      case 'Batch 3':
        filteredData = rowData.filter(row => row.Batch === 3);
        break;
      default:
        return <p style={{ padding: '1rem', fontWeight: 'bold' }}>This batch data does not exist.</p>;
    }

    if (filteredData.length === 0) {
      return <p className='tbu'>To Be Updated</p>;
    }

    return (
      <AgGridReact
        rowData={filteredData}
        rowHeight={50}
        columnDefs={columnDefs}
        theme={themeQuartz}
        icons={customIcons}
        defaultColDef={{
          wrapHeaderText: true,
          autoHeaderHeight: true,
          resizable: true,
          cellClass: 'custom-cell',
          headerClass: 'custom-header',
        }}
      />
    );
  };



  useEffect(() => {
    fetch('http://localhost:5000/externship')
      .then((res) => res.json())
      .then((data: TraineeData[]) => {
        const enrichedData = data.map((trainee) => ({
          ...trainee,
        SQL_Overall_Score: Math.round(
          ([trainee.SQL_1, trainee.SQL_2, trainee.SQL_3].reduce((sum, val) => sum + (val ?? 0), 0)) /
          ([trainee.SQL_1, trainee.SQL_2, trainee.SQL_3].filter(val => val != null).length || 1)
        ),

        Python_Overall_Score: Math.round(
          ([trainee.Python_1, trainee.Python_2, trainee.Python_3].reduce((sum, val) => sum + (val ?? 0), 0)) /
          ([trainee.Python_1, trainee.Python_2, trainee.Python_3].filter(val => val != null).length || 1)
        ),
        }));
        setRowData(enrichedData);
      })
      .catch((err) => console.error('Failed to fetch data:', err));
  }, []);

  const cellStyleForScore = (params: any) => {
    const value = params.value;
    if (typeof value !== 'number') return null;
    return {
      backgroundColor: value >= 30 ? '#d4edda' : '#f8d7da', // green or red
      color: value >= 30 ? 'green' : 'red',
    };
  };

  const columnDefs: (ColDef | ColGroupDef)[] = [
    {
      headerName:'Employee Details',
      headerClass: 'custom-header',
      children:[
          {
          headerName: 'Trainee ID',
          field: 'Trainee_ID',
          sortable: true,
          filter: true,
          maxWidth: 150,
          pinned: 'left',
        },
        {
          headerName: 'Name',
          field: 'Name',
          sortable: true,
          filter: true,
          maxWidth: 150,
          pinned:'left',
        }
      ]
    },
        {
      headerName: 'Python Overall Score',
      minWidth: 100,
      field: 'Python_Overall_Score',
      flex:1,
      sortable:false,
      cellStyle: {
        backgroundColor: '#e5e5ff',
        color: 'black',
      },
    },
    {
      headerName: 'SQL Overall Score',
      minWidth: 100,
      field: 'SQL_Overall_Score',
      flex:1,
      sortable:false,
      cellStyle: {
        backgroundColor: '#e5e5ff',
        color: 'black',
      },
    },
    {
      headerName:'Tech Assesment 1',
      headerClass: 'custom-header',
      children:[
        { headerName: 'Python 1\n(100 Marks)', field: 'Python_1', flex:1, minWidth: 100, cellStyle: cellStyleForScore, sortable:false, },
        { headerName: 'SQL 1\n(100 Marks)', field: 'SQL_1', width: 100, flex:1, minWidth: 100, cellStyle: cellStyleForScore, sortable:false,},
      ]

    },
    { headerName:'Tech Assesment 2',
      headerClass: 'custom-header',
      children:[
            { headerName: 'Python 2\n(100 Marks)', field: 'Python_2', flex:1, minWidth: 100, cellStyle: cellStyleForScore, sortable:false, },
            { headerName: 'SQL 2\n(100 Marks)', field: 'SQL_2', width: 100, flex:1, minWidth: 100, cellStyle: cellStyleForScore, sortable:false,},
      ]

    },
    {
      headerName: 'Tech Assesment 3',
      headerClass: 'custom-header',
      children:[
            { headerName: 'SQL 3\n(100 Marks)', field: 'SQL_3', width: 100, flex:1, minWidth: 100, cellStyle: cellStyleForScore, sortable:false,},
            { headerName: 'Python 3\n(100 Marks)', field: 'Python_3', flex:1, minWidth: 100, cellStyle: cellStyleForScore, sortable:false, },
      ]
    }
  
  ];

  
  

    return (
    <div className="extrenship-wrapper">
        {/* Batch Tabs */}
        <div className='Top-batch-bar'>
          <div className="batch-tabs">
            {batches.map((batch) => (
              <div
                key={batch}
                className={`batch-tab ${selectedBatch === batch ? 'active' : ''}`}
                onClick={() => setSelectedBatch(batch)}
              >
                {batch}
              </div>
            ))}
          </div>
          
          <div className='Date-update'>
            Last updated on {new Date().toLocaleDateString('en-GB')}
          </div>
        </div>

        {/* Note Section */}
        <div className="externship-note">
          <strong>Note: </strong> MCQ-based assessments were conducted as part of the Externship Program for Python and SQL (3 tests each)
        </div>

        <div className="externship-formulas-row">
          <div className="formula-box overall">
            <strong>Overall Tech Assessment (%)</strong> = 
            <div className="formula-inline">
              <div>
                <div className="formula-numerator">Overall Python + Overall SQL</div>
                <div className="formula-line"></div>
                <div className="formula-denominator">200</div>
              </div>
            </div>
            × 100
          </div>
          <div className="formula-box">
            <strong>Overall Python (%)</strong> = 
            <div className="formula-inline">
              <div>
                <div className="formula-numerator">Python 1 + Python 2 + Python 3</div>
                <div className="formula-line"></div>
                <div className="formula-denominator">300</div>
              </div>
            </div>
            × 100
          </div>

          <div className="formula-box">
            <strong>Overall SQL (%)</strong> = 
            <div className="formula-inline">
              <div>
                <div className="formula-numerator">SQL 1 + SQL 2 + SQL 3</div>
                <div className="formula-line"></div>
                <div className="formula-denominator">300</div>
              </div>
            </div>
            × 100
          </div>
        </div>

        {/* Legend */}
        <div className="legend-container">
        <span className="legend-label">Legend:</span>
        <div className="legend-box legend-pass"></div><p>Pass</p>
        <div className="legend-box legend-fail"></div><p>Fail</p>
        <div className="legend-box legend-derived" ></div><p>Derived Scores</p>
        </div>

        {/* AG Grid Table */}
        <div className="ag-theme-quartz ag-grid-container">
          {renderBatchContent(selectedBatch)}
        </div>
    </div>
    );
};

export default Externship;
