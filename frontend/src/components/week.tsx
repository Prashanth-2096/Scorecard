import React, { useEffect, useState } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { ColDef, ColGroupDef, themeQuartz } from 'ag-grid-community';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-quartz.css';
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
import './week.css';
import chart from "../assets/capability_intent_chart.png";

ModuleRegistry.registerModules([AllCommunityModule]);

interface WeekProps {
  batch: string;
  week: string;
}

interface WeekData {
  Trainee_ID: string;
  Name: string;
  Curiosity: string;
  Resilience: string;
  Initiative: string;
  Accountability: string;
  Punctuality: string;
  Discipline: string;
  Analytical_Thinking: string;
  Situational_Awareness: string;
  Effective_Communication: string;
  Problem_Solving_Skills: string;
  Overall_Intent: number;
  Overall_Capabilities: number;
  Profile: string;
  Interview_comment: string;
  Comments: string;
  Commenter_name: string;
}

const customIcons = {
  filter: `<i class="fa fa-search" style="font-size: 14px;"></i>`
};

const Week: React.FC<WeekProps> = ({ batch, week }) => {
  const [rowData, setRowData] = useState<WeekData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('http://localhost:5000/externship');
        const data = await res.json();

        const batchNum = parseInt(batch.replace('Batch ', ''));

        const filterWeekData = (weekField: string) =>
          data
            .filter((trainee: any) => {
              const weekData = trainee[weekField];
              return (
                trainee.Batch === batchNum &&
                weekData &&
                Object.entries(weekData).some(
                  ([key, value]) => key !== '_id' && value !== null
                )
              );
            })
            .map((trainee: any) => {
              const weekMetrics = trainee[weekField];
              const intentMetrics = ['Curiosity', 'Resilience', 'Initiative', 'Accountability', 'Punctuality', 'Discipline'];
              const capabilityMetrics = ['Analytical_Thinking', 'Situational_Awareness', 'Effective_Communication', 'Problem_Solving_Skills'];

              const intentMetCount = intentMetrics.filter(key => weekMetrics[key] === 'Met').length;
              const capabilityMetCount = capabilityMetrics.filter(key => weekMetrics[key] === 'Met').length;

              const Overall_Intent = (intentMetCount / 6) * 100;
              const Overall_Capabilities = (capabilityMetCount / 4) * 100;

              let Profile = '';
              if (Overall_Intent > 59 && Overall_Capabilities > 59) {
                Profile = 'Champion';
              } else if (Overall_Intent > 59 && Overall_Capabilities <= 59) {
                Profile = 'Enthusiast';
              } else if (Overall_Intent <= 59 && Overall_Capabilities > 59) {
                Profile = 'Resistor';
              } else {
                Profile = 'Vulnerable';
              }

              return {
                Trainee_ID: trainee.Trainee_ID,
                Name: trainee.Name,
                ...weekMetrics,
                Overall_Intent: Math.round(Overall_Intent),
                Overall_Capabilities: Math.round(Overall_Capabilities),
                Profile,
                Interview_comment: weekMetrics.Interview_comment || '',
                Comments: weekMetrics.Comments || '',
                Commenter_name: weekMetrics.Commenter_name || ''
              };
            });

        let filtered: WeekData[] = [];

        switch (week) {
          case 'Week 1':
            filtered = filterWeekData('Week_1');
            break;
          case 'Week 2':
            filtered = filterWeekData('Week_2');
            break;
          case 'Week 3':
            filtered = filterWeekData('Week_3');
            break;
          case 'Week 4':
            filtered = filterWeekData('Week_4');
            break;
          default:
            filtered = [];
        }

        setRowData(filtered);
      } catch (err) {
        console.error('Failed to fetch week data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [batch, week]);

  const cellStyleForScore = (params: any) => {
    const value = params.value;
    if (typeof value !== 'string') return null;
    return {
      backgroundColor: value === 'Met' ? '#d4edda' : '#f8d7da',
      color: value === 'Met' ? 'green' : 'red'
    };
  };

  const profileCellStyle = (params: any) => {
    const value = params.value;
    if (!value) return null;

    switch (value) {
      case 'Champion':
        return { backgroundColor: '#dbe9f9', color: '#4a90e2', fontWeight: 'bold' };
      case 'Enthusiast':
        return { backgroundColor: '#ffedcc', color: '#ffa500', fontWeight: 'bold' };
      case 'Resistor':
      case 'Vulnerable':
        return { backgroundColor: '#e8dad0', color: '#8b4513', fontWeight: 'bold' };
      default:
        return null;
    }
  };

  const columnDefs: (ColDef | ColGroupDef)[] = [
    {
      headerName: 'Employee Details',
      headerClass: 'custom-header',
      children: [
        { field: 'Trainee_ID', headerName: 'Trainee ID', pinned: 'left', filter: true, maxWidth: 150 },
        { field: 'Name', headerName: 'Name', pinned: 'left', filter: true, maxWidth: 150 }
      ]
    },
    {
      field: 'Overall_Intent',
      headerName: 'Overall Intent\n(%)',
      sortable: false,
      valueFormatter: (params: any) => `${params.value}`,
      cellStyle: { backgroundColor: '#e5e5ff', color: '#363062', fontWeight: 'bold' }
    },
    {
      field: 'Overall_Capabilities',
      headerName: 'Overall Capabilities\n(%)',
      sortable: false,
      valueFormatter: (params: any) => `${params.value}`,
      cellStyle: { backgroundColor: '#e5e5ff', color: '#363062', fontWeight: 'bold' }
    },
    {
      field: 'Profile',
      headerName: 'Profile',
      sortable: false,
      cellStyle: profileCellStyle
    },
    {
      headerName: 'Intent Metric',
      headerClass: 'custom-header',
      children: [
        { field: 'Curiosity', sortable: false, cellStyle: cellStyleForScore },
        { field: 'Resilience', sortable: false, cellStyle: cellStyleForScore },
        { field: 'Initiative', sortable: false, cellStyle: cellStyleForScore },
        { field: 'Accountability', sortable: false, cellStyle: cellStyleForScore },
        { field: 'Punctuality', sortable: false, cellStyle: cellStyleForScore },
        { field: 'Discipline', sortable: false, cellStyle: cellStyleForScore }
      ]
    },
    {
      headerName: 'Capability Metric',
      headerClass: 'custom-header',
      children: [
        { field: 'Analytical_Thinking', headerName: 'Analytical Thinking', sortable: false, cellStyle: cellStyleForScore },
        { field: 'Situational_Awareness', headerName: 'Situational Awareness', sortable: false, cellStyle: cellStyleForScore },
        { field: 'Effective_Communication', headerName: 'Effective Communication', sortable: false, cellStyle: cellStyleForScore },
        { field: 'Problem_Solving_Skills', headerName: 'Problem Solving Skills', sortable: false, cellStyle: cellStyleForScore }
      ]
    },
    {
      headerName: 'Interview Comment',
      headerClass: 'custom-header',
      children: [
        { field: 'Comments', headerName: 'Comment', sortable: false },
        { field: 'Interviewer_name', headerName: 'Name', sortable: false }
      ]
    }
  ];


  return (

  
    <div className="ag-theme-quartz week-wrapper" style={{ height: '500px', width: '100%' }}>
      {/* Legend Section */}
      {!loading && rowData.length > 0 && (
      <div className="week-legend-wrapper">
        {/* Row 1: Met, Below, Derived */}
        <div className="week-legend-row">
          <strong>Legend:</strong>
          <div className="week-legend-item">
            <div className="week-legend-box week-legend-pass"></div>
            <p>Met</p>
          </div>
          <div className="week-legend-item">
            <div className="week-legend-box week-legend-fail"></div>
            <p>Below</p>
          </div>
          <div className="week-legend-item">
            <div className="week-legend-box week-legend-derived"></div>
            <p>Derived Column</p>
          </div>
        </div>

        {/* Row 2: Champion, Enthusiast, Resistor, Vulnerable */}
        <div className="chart">
          <img src={chart} alt="Capability and Intent chart" />
        </div>
      </div>
    )}

      <div className='ag-theme-quartz ag-grid-container'>
      {loading ? (
        <p>Loading {week} data for {batch}...</p>
      ) : rowData.length === 0 ? (
        <p className='tbu'> <strong>  {week} data for {batch} is TBU</strong> </p>
      ) : (
        <AgGridReact
          rowData={rowData}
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
      )}
      </div>
    </div>
  );
};

export default Week;
