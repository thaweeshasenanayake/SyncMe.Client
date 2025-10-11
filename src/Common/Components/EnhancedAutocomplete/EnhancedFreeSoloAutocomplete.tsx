import {
  Autocomplete,
  AutocompleteProps,
  AutocompleteRenderInputParams,
  CircularProgress,
  Paper,
  TextField,
} from "@mui/material";
import React from "react";

interface IEnhancedFreeSoloAutocompleteProps<T>
  extends Omit<AutocompleteProps<string | T, false, false, true, "div">, "renderInput" | "freeSolo"> {
  label: string;
  required?: boolean;
  error?: boolean;
  helperText?: string;
}

const PaperComponent = (props: React.HTMLAttributes<HTMLElement>) => <Paper {...props} variant="poppup" />;

export const EnhancedFreeSoloAutocomplete = <T,>(props: IEnhancedFreeSoloAutocompleteProps<T>) => {
  const { options, label, required, error, helperText, ...rest } = props;
  return (
    <Autocomplete
      options={options}
      freeSolo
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
        />
      )}
      slots={{
        paper: PaperComponent,
      }}
      {...rest}
    />
  );
};
