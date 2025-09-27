type Props = {
	value: string;
	onChange: (q: string) => void;
};

const SearchBox = ({ value, onChange }: Props) => (
	<input
		type="search"
		value={value}
		onChange={e => onChange(e.target.value)}
		placeholder="Buscar..."
		style={{ padding: 8, fontSize: 16, borderRadius: 4, border: '1px solid #ccc' }}
	/>
);

export default SearchBox;
