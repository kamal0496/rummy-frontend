
const OPTIONS = [
  { value: 'POINTS', label: 'Points Rummy', hint: 'No elimination' },
  { value: '101', label: 'Pool 101', hint: 'Out at 101' },
  { value: '201', label: 'Pool 201', hint: 'Out at 201' },
  { value: 'CUSTOM', label: 'Custom pool', hint: 'Choose the limit' },
];

export default function RulesSelector({
  rule,
  customPoints,
  error,
  onRuleChange,
  onCustomPointsChange,
}) {
  return (
    <fieldset className="field">
      <legend>Game type</legend>

      <div className="choice-grid">
        {OPTIONS.map((option) => (
          <label
            key={option.value}
            className={`choice ${rule === option.value ? 'choice-selected' : ''}`}
          >
            <input
              type="radio"
              name="rules"
              value={option.value}
              checked={rule === option.value}
              onChange={() => onRuleChange(option.value)}
            />
            <span className="choice-title">{option.label}</span>
            <span className="choice-hint">{option.hint}</span>
          </label>
        ))}
      </div>

      {rule === 'CUSTOM' && (
        <div className="field">
          <label htmlFor="custom-points">Elimination limit (points)</label>
          <input
            id="custom-points"
            type="number"
            inputMode="numeric"
            min="1"
            step="1"
            value={customPoints}
            placeholder="e.g. 151"
            aria-invalid={Boolean(error)}
            onChange={(event) => onCustomPointsChange(event.target.value)}
          />
          {error && <p className="field-error">{error}</p>}
        </div>
      )}
    </fieldset>
  );
}