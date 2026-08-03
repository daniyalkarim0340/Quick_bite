import { useEffect, useRef, useState } from "react";
import Input from "../UI/Input";

/**
 * Reusable autocomplete input with dropdown suggestions.
 * Pass getSuggestions(query) => Promise<items[] | null>
 * Return null to skip opening the dropdown.
 */
const Autocomplete = ({
  value = "",
  onChange,
  onSelect,
  getSuggestions,
  placeholder,
  icon,
  endAdornment,
  className = "",
  inputClassName,
  renderItem,
  emptyText = "No results",
  debounce = 300,
  ...rest
}) => {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const wrap = useRef(null);
  const skip = useRef(false);
  const fetchRef = useRef(getSuggestions);

  useEffect(() => {
    fetchRef.current = getSuggestions;
  }, [getSuggestions]);

  useEffect(() => {
    const close = (e) => {
      if (wrap.current && !wrap.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  useEffect(() => {
    if (skip.current) {
      skip.current = false;
      return;
    }
    if (!fetchRef.current || !String(value).trim()) {
      setItems([]);
      setOpen(false);
      return;
    }
    const t = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetchRef.current(String(value).trim());
        if (res == null) {
          setItems([]);
          setOpen(false);
          return;
        }
        setItems(res);
        setOpen(true);
      } catch {
        setItems([]);
        setOpen(false);
      } finally {
        setLoading(false);
      }
    }, debounce);
    return () => clearTimeout(t);
  }, [value, debounce]);

  const pick = (item) => {
    skip.current = true;
    onSelect?.(item);
    setOpen(false);
    setItems([]);
  };

  return (
    <div className={`relative w-full ${className}`} ref={wrap}>
      <Input
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        icon={icon}
        endAdornment={endAdornment}
        inputClassName={inputClassName}
        autoComplete="off"
        {...rest}
      />
      {open && getSuggestions && (
        <ul className="absolute z-50 top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-xl max-h-52 overflow-y-auto">
          {loading ? (
            <li className="px-4 py-3 text-sm text-gray-400 text-center">Loading…</li>
          ) : items.length === 0 ? (
            <li className="px-4 py-3 text-sm text-gray-400 text-center">{emptyText}</li>
          ) : (
            items.map((item, i) => (
              <li key={item.id ?? item._id ?? item.label ?? i}>
                <button
                  type="button"
                  className="w-full text-left px-3 py-2.5 hover:bg-orange-50 text-sm transition-colors"
                  onClick={() => pick(item)}
                >
                  {renderItem
                    ? renderItem(item)
                    : (item.label ?? item.name ?? String(item))}
                </button>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
};

export default Autocomplete;
