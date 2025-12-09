export const eventDefinitions = {
  product: {
    label: "Product Related",
    events: {
      "Product Purchased": {
        properties: [
          { field: "transaction_id", label: "Transaction ID", type: "string" },
          { field: "date", label: "Date", type: "date" },
          { field: "product", label: "Product", type: "text_array" },
          { field: "total_items", label: "Total Items", type: "number" },
          { field: "total_cost", label: "Total Cost", type: "number" },
          { field: "payment_method", label: "Payment Method", type: "string", values: ['Credit Card', 'Cash', 'Mobile Payment'] },
          { field: "store_type", label: "Store Type", type: "string", values: ['Warehouse Club', 'Specialty Store', 'Department Store'] },
          { field: "discount_applied", label: "Discount Applied", type: "boolean" },
          { field: "season", label: "Season", type: "string", values: ['Winter', 'Spring', 'Summer', 'Fall'] },
          { field: "promotion", label: "Promotion", type: "string", values: ['None', 'BOGO (Buy One Get One)'] }
        ]
      }
    }
  }
};

export const eventProperties = [
  { field: 'date', label: 'Date', type: 'date' },
  { field: 'product', label: 'Product', type: 'text_array' },
  { field: 'total_items', label: 'Total Items', type: 'number' },
  { field: 'total_cost', label: 'Total Cost', type: 'number' },
  { field: 'payment_method', label: 'Payment Method', type: 'string', values: ['Credit Card', 'Cash', 'Mobile Payment'] },
  { field: 'store_type', label: 'Store Type', type: 'string', values: ['Warehouse Club', 'Specialty Store', 'Department Store'] },
  { field: 'discount_applied', label: 'Discount Applied', type: 'boolean' },
  { field: 'season', label: 'Season', type: 'string', values: ['Winter', 'Spring', 'Summer', 'Fall'] },
  { field: 'promotion', label: 'Promotion', type: 'string', values: ['None', 'BOGO (Buy One Get One)'] }
];
