

const Field = ({ label, as = "input", ...props }) => {
  const Component = as;
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-ink">{label}</span>
      <Component
        {...props}
        className="w-full rounded-2xl border border-line bg-white px-4 py-3.5 text-[15px] text-ink placeholder:text-ink-muted/70 transition-all duration-300 focus:border-ember focus:outline-none focus:ring-4 focus:ring-ember/15"
      />
    </label>
  );
};

export default Field;
