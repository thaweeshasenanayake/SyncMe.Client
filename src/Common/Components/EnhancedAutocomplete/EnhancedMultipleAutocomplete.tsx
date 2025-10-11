import {
  Autocomplete,
  AutocompleteProps,
  AutocompleteRenderInputParams,
  CircularProgress,
  Paper,
  TextField,
} from "@mui/material";
import React from "react";

interface IEnhancedMultipleAutocompleteProps<T> extends Omit<AutocompleteProps<T, true, true, false, "div">, "renderInput"> {
  label: string;
  required?: boolean;
  error?: boolean;
  helperText?: string;
}

const PaperComponent = (props: React.HTMLAttributes<HTMLElement>) => <Paper {...props} variant="poppup" />;

export const EnhancedMultipleAutocomplete = <T,>(props: IEnhancedMultipleAutocompleteProps<T>) => {
  const { options, label, required, error, helperText, disableCloseOnSelect = true, ...rest } = props;
  return (
    <Autocomplete
      options={options}
      disableCloseOnSelect={disableCloseOnSelect}
      renderInput={(params: AutocompleteRenderInputParams) => (
        <TextField
          {...params}
          label={label}
          required={required}
          error={error}
          helperText={helperText}
          slotProps={{
            htmlInput: {
              ...params.inputProps,
              autoComplete: "new-password",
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
          onKeyDown={(event) => {
            if (event.key === "Backspace") {
              event.stopPropagation();
            }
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
