interface ProductFiltersProps {
    categories: string[];
    selectedCategory: string;
    onCategoryChange: (category: string) => void;
    sort: string;
    onSortChange: (sort: string) => void;
  }
  
  function ProductFilters({
    categories,
    selectedCategory,
    onCategoryChange,
    sort,
    onSortChange,
  }: ProductFiltersProps) {
    return (
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
  
        {/* Category Filter */}
        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="border rounded-lg px-4 py-3 bg-white"
        >
          <option value="all">All Categories</option>
  
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
  
        {/* Sorting */}
        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          className="border rounded-lg px-4 py-3 bg-white"
        >
          <option value="default">Sort By</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
        </select>
      </div>
    );
  }
  
  export default ProductFilters;