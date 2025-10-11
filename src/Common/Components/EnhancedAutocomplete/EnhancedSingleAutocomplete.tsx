import {
  Autocomplete,
  AutocompleteProps,
  AutocompleteRenderInputParams,
  CircularProgress,
  Paper,
  TextField,
} from "@mui/material";
import React from "react";

interface IEnhancedSingleAutocompleteProps<T>
  extends Omit<Omit<AutocompleteProps<T, false, boolean, false, "div">, "renderInput">, "onBlur"> {
  label?: string;
  placeholder?: string;
  required?: boolean;
  error?: boolean;
  helperText?: string;
  onBlur?: React.FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>;
}

const PaperComponent = (props: React.HTMLAttributes<HTMLElement>) => <Paper {...props} variant="poppup" />;

export const EnhancedSingleAutocomplete = <T,>(props: IEnhancedSingleAutocompleteProps<T>) => {
  const { options, label, placeholder, required, error, helperText, onBlur, ...rest } = props;

  return (
    <Autocomplete
      options={options}
      renderInput={(params: AutocompleteRenderInputParams) => (
        <TextField
          {...params}
          name={params.id}
          label={label}
          placeholder={placeholder}
          required={required}
          error={error}
          helperText={helperText}
          onBlur={onBlur}
          slotProps={{
            htmlInput: {
              ...params.inputProps,
            },
            input: {
              ...params.InputProps,
              endAdornment: (
                <React.Fragment>
                  {rest.loading ? <CircularProgress color="inherit" size={18} /> : null}
                  {params.InputProps.endAdornment}
                </React.Fragment>
              ),
            },
          }}
        />
      )}
      slots={{
        paper: PaperComponent,
      }}
      {...rest}
    />
  );
};
