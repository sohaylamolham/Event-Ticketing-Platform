export default function SearchBar({ value, onChange }) {
  return (
    <div className="search">
      <svg className="search__icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <input
        type="search"
        className="search__input"
        placeholder="Search by event, category or venue"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search events"
      />
    </div>
  );
}
