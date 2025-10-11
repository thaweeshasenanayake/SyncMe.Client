import { FormControl, FormHelperText, InputLabel, MenuItem, Select } from "@mui/material";

interface IEhnacedSelectProps<T> {
  id: string;
  name: string;
  label: string;
  required?: boolean;
  optionLabelkey: keyof T;
  value: T | null;
  valueKey: keyof T;
  options: T[];
  onChange: (value: T) => void;
  onBlur?: React.FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  error?: boolean;
  helperText?: string;
  disabled?: boolean;
}

export const EnhancedSelect = <T,>(props: IEhnacedSelectProps<T>) => {
  const {
    id,
    name,
    label,
    optionLabelkey,
    required,
    value,
    valueKey,
    options,
    onChange,
    onBlur,
    error,
    helperText,
    disabled,
  } = props;

  return (
    <FormControl disabled={disabled} fullWidth size="small" required={required} error={error}>
      <InputLabel id={`${label}-label`}>{label}</InputLabel>
      <Select
        labelId={`${label}-label`}
        id={`${id}-selector`}
        name={name}
        label={label}
        value={value ? value[valueKey] : ""}
        onChange={(event) => {
          onChange(options.find((option) => `${option[valueKey]}` === event.target.value) as T);
        }}
        onBlur={onBlur}
      >
        {options.map((option) => (
          <MenuItem key={`${option[valueKey]}`} value={`${option[valueKey]}`}>
            <>{`${option[optionLabelkey]}`}</>
          </MenuItem>
        ))}
      </Select>
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
};
