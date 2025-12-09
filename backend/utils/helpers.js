  export function employeeSizeConverter(input) {
    const categories = [
      { range: [1000, Infinity], label: '1000+' },
      { range: [500, 999], label: '500-999' },
      { range: [100, 499], label: '100-499' },
      { range: [10, 99], label: '10-99' },
      { range: [1, 9], label: '1-9' }
    ];
  
    // If input is a string, normalize to number
    if (typeof input === 'string') {
      if (input === '1000+') return 1000;
  
      const [min, max] = input.split('-').map(Number);
      if (isNaN(min) || isNaN(max)) {
        throw new Error(`Invalid employee size format: ${input}`);
      }
      return Math.ceil((min + max) / 2);
    }
  
    // If input is a number, categorize to string
    if (typeof input === 'number') {
      if (input < 1) {
        throw new Error(`Invalid employee size: ${input}`);
      }
      const category = categories.find(cat => input >= cat.range[0] && input <= cat.range[1]);
      return category ? category.label : 'Unknown';
    }
  
    throw new Error(`Invalid input type: ${typeof input}`);
  }

  export function isValidSelectQuery(query) {
    // Simple check to ensure the query starts with SELECT
    return query.trim().toLowerCase().startsWith('select');
  }


  export function revenueConverter(input) {
    const categories = [
      { range: [10000000000, Infinity], label: '$10B+' },
      { range: [1000000000, 10000000000], label: '$1B-$10B' },
      { range: [500000000, 1000000000], label: '$500M-$1B' },
      { range: [250000000, 500000000], label: '$250M-$500M' },
      { range: [100000000, 250000000], label: '$100M-$250M' },
      { range: [50000000, 100000000], label: '$50M-$100M' },
      { range: [10000000, 50000000], label: '$10M-$50M' },
      { range: [1000000, 10000000], label: '$1M-$10M' },
      { range: [0, 1000000], label: '$0-$1M' }
    ];
  
    function parseRevenue(str) {
      const multipliers = { 'B': 1e9, 'M': 1e6 };
      return parseFloat(str.replace('$', '')) * (multipliers[str.slice(-1)] || 1);
    }
  
    // If input is a string, normalize to number
    if (typeof input === 'string') {
      if (input.endsWith('+')) {
        return parseRevenue(input.slice(0, -1));
      }
  
      const [min, max] = input.split('-').map(parseRevenue);
      if (isNaN(min) || isNaN(max)) {
        throw new Error(`Invalid revenue format: ${input}`);
      }
      return (min + max) / 2;
    }
  
    // If input is a number, categorize to string
    if (typeof input === 'number') {
      if (input < 0) {
        throw new Error(`Invalid revenue amount: ${input}`);
      }
      const category = categories.find(cat => input >= cat.range[0] && input <= cat.range[1]);
      return category ? category.label : 'Unknown';
    }
  
    throw new Error(`Invalid input type: ${typeof input}`);
  }