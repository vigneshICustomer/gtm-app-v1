import React, { useState, useCallback, useRef, useMemo } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { ModuleRegistry } from 'ag-grid-community';
import { 
  AllEnterpriseModule,
  ServerSideRowModelModule 
} from 'ag-grid-enterprise';
import TechStackRenderer from './TechStackRenderer';
import TechStackFilter from './TechStackFilter';
import { getSegmentGridData, getColumnFilterValues } from '../../services/audience';
import OverallScoreRenderer from './OverallScoreRenderer';
import TierRenderer from './TierRenderer';
import SignalsRenderer from './SignalsRenderer';
import SignalsFilter from './SignalsFilter';
import './AccountTable.css'

ModuleRegistry.registerModules([
  AllEnterpriseModule,
  ServerSideRowModelModule
]);

const createServerSideDatasource = (table_id, onCountUpdate, setLoading, setError) => {
  return {
    getRows: async (params) => {
      const filterModel = { ...params.request.filterModel };
      const techFilter = filterModel.technographic;
      const profileSignalsFilter = filterModel.profile_signals;
      const relevanceSignalsFilter = filterModel.relevance_signals_signals;
      
      if (techFilter?.values?.length > 0) {
        filterModel.technographic = {
          filterType: 'tech',
          type: 'set',
          values: techFilter.values
        };
      }

      if (profileSignalsFilter?.values?.length > 0) {
        filterModel.profile_signals = {
          filterType: 'signals',
          type: 'set',
          values: profileSignalsFilter.values
        };
      }

      if (relevanceSignalsFilter?.values?.length > 0) {
        filterModel.relevance_signals_signals = {
          filterType: 'signals',
          type: 'set',
          values: relevanceSignalsFilter.values
        };
      }
      
      try {
        setLoading(true);
        setError(null);

        const response = await getSegmentGridData({
          startRow: params.request.startRow,
          endRow: params.request.endRow,
          filterModel: filterModel,
          sortModel: params.request.sortModel || [],
          table_id
        });

        if (!response?.data) {
          throw new Error('Invalid response from server');
        }

        const { rows, lastRow, totalCount, pageSize, currentPage } = response.data;

        if (!Array.isArray(rows)) {
          throw new Error('Invalid rows data received');
        }

        if (onCountUpdate && typeof totalCount === 'number') {
          onCountUpdate(totalCount);
        }

        params.success({
          rowData: rows,
          rowCount: lastRow,
          totalPages: Math.ceil(totalCount / pageSize)
        });

        if (params.api) {
          if (rows.length === 0) {
            params.api.showNoRowsOverlay();
          } else {
            params.api.hideOverlay();
          }
        }
      } catch (error) {
        console.error('Error fetching data:', error);
        setError(error.message || 'Failed to load data');
        params.fail();
      } finally {
        setLoading(false);
      }
    }
  };
};

const NewAudienceTableView = ({ onCountUpdate, table_id }) => {
  const gridRef = useRef();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const autoSizeStrategy = useMemo(() => { 
    return {
          type: 'fitCellContents'
      };
  }, []);

  const columnDefs = [
    {
      headerName: 'Account',
      field: 'input_account_name',
      cellStyle: {'padding-top': 'auto', 'padding-bottom': 'auto'},
      minWidth: 200,
      // filter: 'agSetColumnFilter',
      // filterParams: {
      //   values: async (params) => {
      //     try {
      //       const response = await getColumnFilterValues({
      //         field: 'input_account_name',
      //         table_id
      //       });
      //       if (response?.data?.values) {
      //         params.success(response.data.values);
      //       } else {
      //         params.success([]);
      //       }
      //     } catch (error) {
      //       console.error('Error fetching account_name values:', error);
      //       params.success([]);
      //     }
      //   },
      //   suppressSorting: true,
      //   suppressMiniFilter: false
      // }
    },
    {
      headerName: 'Ranking Score',
      field: 'overall_fit',
      sort: 'desc',
      minWidth: 200,
      cellRenderer: OverallScoreRenderer,
      // filter: 'agNumberColumnFilter',
      // filterParams: {
      //   filterOptions: ['equals', 'greaterThan', 'lessThan', 'inRange'],
      //   defaultOption: 'equals'
      // }
    },
    {
      headerName: 'Tier',
      field: 'tier',
      headerTooltip: '',
      minWidth: 150,
      cellRenderer: TierRenderer,
      // filter: 'agSetColumnFilter',
      // filterParams: {
      //   values: async (params) => {
      //     try {
      //       const response = await getColumnFilterValues({
      //         field: 'tier',
      //         table_id
      //       });
      //       if (response?.data?.values) {
      //         params.success(response.data.values);
      //       } else {
      //         params.success([]);
      //       }
      //     } catch (error) {
      //       console.error('Error fetching tier values:', error);
      //       params.success([]);
      //     }
      //   },
      //   suppressSorting: true,
      //   suppressMiniFilter: false
      // }
    },
    {
      headerName: 'Tag',
      field: 'tag',
      minWidth: 200,
      // cellRenderer: TierRenderer,
      // filter: 'agSetColumnFilter',
      // filterParams: {
      //   values: async (params) => {
      //     try {
      //       const response = await getColumnFilterValues({
      //         field: 'tag',
      //         table_id
      //       });
      //       if (response?.data?.values) {
      //         params.success(response.data.values);
      //       } else {
      //         params.success([]);
      //       }
      //     } catch (error) {
      //       console.error('Error fetching tag values:', error);
      //       params.success([]);
      //     }
      //   },
      //   suppressSorting: true,
      //   suppressMiniFilter: false
      // }
    },
    {
      headerName: 'Marketing List',
      field: 'marketing_list',
      minWidth: 200,
      // cellRenderer: TierRenderer,
      // filter: 'agSetColumnFilter',
      // filterParams: {
      //   values: async (params) => {
      //     try {
      //       const response = await getColumnFilterValues({
      //         field: 'marketing_list',
      //         table_id
      //       });
      //       if (response?.data?.values) {
      //         params.success(response.data.values);
      //       } else {
      //         params.success([]);
      //       }
      //     } catch (error) {
      //       console.error('Error fetching marketing_list values:', error);
      //       params.success([]);
      //     }
      //   },
      //   suppressSorting: true,
      //   suppressMiniFilter: false
      // }
    },
    {
      headerName: 'Org Type',
      field: 'organization_type',
      minWidth: 200,
      // cellRenderer: TierRenderer,
      // filter: 'agSetColumnFilter',
      // filterParams: {
      //   values: async (params) => {
      //     try {
      //       const response = await getColumnFilterValues({
      //         field: 'organization_type',
      //         table_id
      //       });
      //       if (response?.data?.values) {
      //         params.success(response.data.values);
      //       } else {
      //         params.success([]);
      //       }
      //     } catch (error) {
      //       console.error('Error fetching organization_type values:', error);
      //       params.success([]);
      //     }
      //   },
      //   suppressSorting: true,
      //   suppressMiniFilter: false
      // }
    },
    {
      headerName: 'Tech Stack',
      field: 'technographic',
      minWidth: 300,
      cellRenderer: TechStackRenderer,
      // filter: TechStackFilter,
      // filterParams: {
      //   getValues: async (params) => {
      //     try {
      //       const response = await getColumnFilterValues({
      //         field: 'technographic',
      //         table_id,
      //         page: params.page || 1,
      //         pageSize: 100,
      //         search: params.searchText || ''
      //       });

      //       if (!response?.data) {
      //         console.warn('Invalid response from getColumnFilterValues:', response);
      //         return { values: [], pagination: { hasMore: false } };
      //       }

      //       return response.data;
      //     } catch (error) {
      //       console.error('Error in getValues:', error);
      //       return { values: [], pagination: { hasMore: false } };
      //     }
      //   },
      //   // Pass grid API to filter component
      //   api: gridRef.current?.api,
      //   // Enable buttons
      //   buttons: ['apply', 'reset'],
      //   closeOnApply: true,
      //   // Enable search
      //   suppressMiniFilter: false,
      //   // Enable infinite scroll
      //   infinite: true
      // },
      valueGetter: (params) => {
        try {
          if (!params.data?.technographic) return [];
          const tech = JSON.parse(params.data.technographic);
          return tech.technographic || [];
        } catch (e) {
          return [];
        }
      }
    },
    {
      headerName: 'Signals',
      field: 'signal_score',
      minWidth: 300,
      cellRenderer: SignalsRenderer,
      // filter: SignalsFilter,
      // filterParams: {
      //   api: gridRef.current?.api,
      //   buttons: ['apply', 'reset'],
      //   closeOnApply: true,
      //   suppressMiniFilter: false,
      //   infinite: true
      // }
    },
    {
      headerName: 'Industry',
      field: 'account_industry',
      minWidth: '300',
      // filter: 'agSetColumnFilter',
      // filterParams: {
      //   values: async (params) => {
      //     try {
      //       const response = await getColumnFilterValues({
      //         field: 'account_industry',
      //         table_id
      //       });
      //       if (response?.data?.values) {
      //         params.success(response.data.values);
      //       } else {
      //         params.success([]);
      //       }
      //     } catch (error) {
      //       console.error('Error fetching account_industry values:', error);
      //       params.success([]);
      //     }
      //   },
      //   suppressSorting: true,
      //   suppressMiniFilter: false
      // }
    },
    {
      headerName: 'Sub Industry',
      field: 'account_subindustry',
      minWidth: '300',
      // filter: 'agSetColumnFilter',
      // filterParams: {
      //   values: async (params) => {
      //     try {
      //       const response = await getColumnFilterValues({
      //         field: 'account_subindustry',
      //         table_id
      //       });
      //       if (response?.data?.values) {
      //         params.success(response.data.values);
      //       } else {
      //         params.success([]);
      //       }
      //     } catch (error) {
      //       console.error('Error fetching account_subindustry values:', error);
      //       params.success([]);
      //     }
      //   },
      //   suppressSorting: true,
      //   suppressMiniFilter: false
      // }
    },
    {
      headerName: 'GICS Code',
      field: 'gics_code',
      minWidth: '180',
      // filter: 'agSetColumnFilter',
      // filterParams: {
      //   values: async (params) => {
      //     try {
      //       const response = await getColumnFilterValues({
      //         field: 'gics_code',
      //         table_id
      //       });
      //       if (response?.data?.values) {
      //         params.success(response.data.values);
      //       } else {
      //         params.success([]);
      //       }
      //     } catch (error) {
      //       console.error('Error fetching gics_code values:', error);
      //       params.success([]);
      //     }
      //   },
      //   suppressSorting: true,
      //   suppressMiniFilter: false
      // }
    },
    {
      headerName: 'SIC Code',
      field: 'sic_code',
      minWidth: '200',
      // filter: 'agSetColumnFilter',
      // filterParams: {
      //   values: async (params) => {
      //     try {
      //       const response = await getColumnFilterValues({
      //         field: 'sic_code',
      //         table_id
      //       });
      //       if (response?.data?.values) {
      //         params.success(response.data.values);
      //       } else {
      //         params.success([]);
      //       }
      //     } catch (error) {
      //       console.error('Error fetching sic_code values:', error);
      //       params.success([]);
      //     }
      //   },
      //   suppressSorting: true,
      //   suppressMiniFilter: false
      // }
    },
    {
      headerName: 'NAICS Code',
      field: 'naics_code',
      minWidth: '200',
      // filter: 'agSetColumnFilter',
      // filterParams: {
      //   values: async (params) => {
      //     try {
      //       const response = await getColumnFilterValues({
      //         field: 'naics_code',
      //         table_id
      //       });
      //       if (response?.data?.values) {
      //         params.success(response.data.values);
      //       } else {
      //         params.success([]);
      //       }
      //     } catch (error) {
      //       console.error('Error fetching naics_code values:', error);
      //       params.success([]);
      //     }
      //   },
      //   suppressSorting: true,
      //   suppressMiniFilter: false
      // }
    },
    {
      headerName: 'Revenue',
      field: 'account_revenue',
      // filter: 'agSetColumnFilter',
      // filterParams: {
      //   values: async (params) => {
      //     try {
      //       const response = await getColumnFilterValues({
      //         field: 'account_revenue',
      //         table_id
      //       });
      //       if (response?.data?.values) {
      //         params.success(response.data.values);
      //       } else {
      //         params.success([]);
      //       }
      //     } catch (error) {
      //       console.error('Error fetching account_revenue values:', error);
      //       params.success([]);
      //     }
      //   },
      //   suppressSorting: true,
      //   suppressMiniFilter: false
      // }
    },
    {
      headerName: 'Employees',
      field: 'account_employees',
      // filter: 'agSetColumnFilter',
      // filterParams: {
      //   values: async (params) => {
      //     try {
      //       const response = await getColumnFilterValues({
      //         field: 'account_employees',
      //         table_id
      //       });
      //       if (response?.data?.values) {
      //         params.success(response.data.values);
      //       } else {
      //         params.success([]);
      //       }
      //     } catch (error) {
      //       console.error('Error fetching account_employees values:', error);
      //       params.success([]);
      //     }
      //   },
      //   suppressSorting: true,
      //   suppressMiniFilter: false
      // }
    },
    {
      headerName: 'Country',
      field: 'account_country',
      // filter: 'agSetColumnFilter',
      // filterParams: {
      //   values: async (params) => {
      //     try {
      //       const response = await getColumnFilterValues({
      //         field: 'account_country',
      //         table_id
      //       });
      //       if (response?.data?.values) {
      //         params.success(response.data.values);
      //       } else {
      //         params.success([]);
      //       }
      //     } catch (error) {
      //       console.error('Error fetching account_country values:', error);
      //       params.success([]);
      //     }
      //   },
      //   suppressSorting: true,
      //   suppressMiniFilter: false
      // }
    },
    {
      headerName: 'State',
      field: 'account_addressstate',
      // filter: 'agSetColumnFilter',
      // filterParams: {
      //   values: async (params) => {
      //     try {
      //       const response = await getColumnFilterValues({
      //         field: 'account_addressstate',
      //         table_id
      //       });
      //       if (response?.data?.values) {
      //         params.success(response.data.values);
      //       } else {
      //         params.success([]);
      //       }
      //     } catch (error) {
      //       console.error('Error fetching account_addressstate values:', error);
      //       params.success([]);
      //     }
      //   },
      //   suppressSorting: true,
      //   suppressMiniFilter: false
      // }
    },
    {
      headerName: 'City',
      field: 'account_addresscity',
      // filter: 'agSetColumnFilter',
      // filterParams: {
      //   values: async (params) => {
      //     try {
      //       const response = await getColumnFilterValues({
      //         field: 'account_addresscity',
      //         table_id
      //       });
      //       if (response?.data?.values) {
      //         params.success(response.data.values);
      //       } else {
      //         params.success([]);
      //       }
      //     } catch (error) {
      //       console.error('Error fetching account_addresscity values:', error);
      //       params.success([]);
      //     }
      //   },
      //   suppressSorting: true,
      //   suppressMiniFilter: false
      // }
    },
    {
      headerName: 'Continent Code',
      field: 'account_continentcode',
      // filter: 'agSetColumnFilter',
      // filterParams: {
      //   values: async (params) => {
      //     try {
      //       const response = await getColumnFilterValues({
      //         field: 'account_continentcode',
      //         table_id
      //       });
      //       if (response?.data?.values) {
      //         params.success(response.data.values);
      //       } else {
      //         params.success([]);
      //       }
      //     } catch (error) {
      //       console.error('Error fetching account_continentcode values:', error);
      //       params.success([]);
      //     }
      //   },
      //   suppressSorting: true,
      //   suppressMiniFilter: false
      // }
    },
    {
      headerName: 'Zip Code',
      field: 'account_addresszip',
      // filter: 'agSetColumnFilter',
      // filterParams: {
      //   values: async (params) => {
      //     try {
      //       const response = await getColumnFilterValues({
      //         field: 'account_addresszip',
      //         table_id
      //       });
      //       if (response?.data?.values) {
      //         params.success(response.data.values);
      //       } else {
      //         params.success([]);
      //       }
      //     } catch (error) {
      //       console.error('Error fetching account_addresszip values:', error);
      //       params.success([]);
      //     }
      //   },
      //   suppressSorting: true,
      //   suppressMiniFilter: false
      // }
    },
    {
      headerName: 'Zip Code',
      field: 'account_addresszip',
      // filter: 'agSetColumnFilter',
      // filterParams: {
      //   values: async (params) => {
      //     try {
      //       const response = await getColumnFilterValues({
      //         field: 'account_addresszip',
      //         table_id
      //       });
      //       if (response?.data?.values) {
      //         params.success(response.data.values);
      //       } else {
      //         params.success([]);
      //       }
      //     } catch (error) {
      //       console.error('Error fetching account_addresszip values:', error);
      //       params.success([]);
      //     }
      //   },
      //   suppressSorting: true,
      //   suppressMiniFilter: false
      // }
    },
    {
      headerName: 'Location Tag',
      field: 'location_tag',
      // filter: 'agSetColumnFilter',
      // filterParams: {
      //   values: async (params) => {
      //     try {
      //       const response = await getColumnFilterValues({
      //         field: 'location_tag',
      //         table_id
      //       });
      //       if (response?.data?.values) {
      //         params.success(response.data.values);
      //       } else {
      //         params.success([]);
      //       }
      //     } catch (error) {
      //       console.error('Error fetching location_tag values:', error);
      //       params.success([]);
      //     }
      //   },
      //   suppressSorting: true,
      //   suppressMiniFilter: false
      // }
    },

  ];

  const defaultColDef = {
    flex: 1,
    minWidth: 150,
    sortable: true,
    // filter: true,
    // floatingFilter: true,
    // filterParams: {
    //   buttons: ['apply', 'reset'],
    //   closeOnApply: true
    // }
  };

  const onGridReady = useCallback((params) => {
    if (!table_id) {
      const error = 'Table ID is required';
      console.error(error);
      setError(error);
      return;
    }

    const datasource = createServerSideDatasource(
      table_id,
      onCountUpdate,
      setLoading,
      setError
    );
    params.api.setGridOption("serverSideDatasource", datasource);
  }, [table_id, onCountUpdate]);

  const onFilterChanged = useCallback(() => {
    if (gridRef.current) {
      const filterModel = gridRef.current.api.getFilterModel();
      console.log('Filter changed:', filterModel);
      gridRef.current.api.showLoadingOverlay();
    }
  }, [gridRef.current]);

  return (
    <div>
      {error && (
        <div style={{ 
          padding: '10px', 
          marginBottom: '10px', 
          backgroundColor: '#ffebee', 
          color: '#c62828', 
          borderRadius: '4px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between' 
        }}>
          <span>{error}</span>
          <button 
            onClick={() => {
              setError(null);
              gridRef.current?.api.purgeServerSideCache();
            }}
            style={{
              padding: '4px 8px',
              border: 'none',
              borderRadius: '4px',
              backgroundColor: '#c62828',
              color: 'white',
              cursor: 'pointer'
            }}
          >
            Retry
          </button>
        </div>
      )}
      <div 
        style={{ height: '65vh', width: '100%', position: 'relative' }}
      >
        <AgGridReact
          ref={gridRef}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          autoSizeStrategy={autoSizeStrategy}
          rowModelType="serverSide"
          serverSideStoreType="partial"
          cacheBlockSize={100}
          maxBlocksInCache={10}
          blockLoadDebounceMillis={300}
          maxConcurrentDatasourceRequests={1}
          purgeClosedRowNodes={true}
          suppressPaginationPanel={false}
          pagination={true}
          paginationPageSize={20}
          onGridReady={onGridReady}
          onFilterChanged={onFilterChanged}
          loadingOverlayComponent={() => (
            <div style={{
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'rgba(255, 255, 255, 0.8)'
            }}>
              <div style={{
                padding: '20px',
                backgroundColor: 'white',
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
              }}>
                Loading data...
              </div>
            </div>
          )}
          noRowsOverlayComponent={() => (
            <div style={{
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              No data found
            </div>
          )}
          getRowHeight={(params) => {
            // Return the row's current height or default to 85
            return params.node.rowHeight || 85;
          }}
          debug={process.env.NODE_ENV === 'development'}
          animateRows={true}
        />
      </div>
    </div>
  );
};

export default NewAudienceTableView;
