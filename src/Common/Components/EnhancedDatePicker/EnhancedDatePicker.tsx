import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import React from "react";
import dayjs from "dayjs";
import { DateValidationError } from "@mui/x-date-pickers";

interface IEnhancedDatePickerProps {
  value: dayjs.Dayjs | null;
  onChange: (value: dayjs.Dayjs | null) => void;
  label?: React.ReactNode;
  helperText?: React.ReactNode;
  error?: boolean;
  placeholder?: string;
  disabled?: boolean;
  onBlur?: React.FocusEventHandler<HTMLDivElement | HTMLInputElement | HTMLTextAreaElement>;
  autoFocus?: boolean;
  required?: boolean;
  maxDate?: dayjs.Dayjs;
  minDate?: dayjs.Dayjs;
  onError?: (error: DateValidationError, value: dayjs.Dayjs | null) => void;
  clearable?: boolean;
  onClear?: () => void;
}

export const EnhancedDatePicker: React.FC<IEnhancedDatePickerProps> = (props) => {
  const {
    value,
    onChange,
    label,
    helperText,
    error,
    placeholder,
    disabled,
    onBlur,
    autoFocus,
    required,
    maxDate,
    minDate,
    onError,
    clearable,
    onClear,
  } = props;

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
        autoFocus={autoFocus}
        disabled={disabled}
        value={value}
        onChange={onChange}
        maxDate={maxDate}
        minDate={minDate}
        label={label}
        slotProps={{
          popper: {
            style: { zIndex: 10000 },
            onBlur,
          },
          desktopPaper: {
            variant: "poppup",
          },

          textField: {
            fullWidth: true,
            placeholder: placeholder,
            error: error,
            helperText: error ? helperText : "",
            size: "small",
            required: required,
            onBlur: onBlur,
          },
          openPickerButton: {
            size: "small",
          },
          field: {
            clearable: clearable,
            onClear: () => onClear && onClear(),
          },
        }}
        sx={{
          zIndex: 1500,
          "& .MuiSvgIcon-root": {
            fontSize: "16px",
          },
        }}
        onError={onError}
      />
    </LocalizationProvider>
  );
};
