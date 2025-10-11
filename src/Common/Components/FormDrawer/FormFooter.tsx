import { Box, Button, ButtonGroup, Stack, Typography, useTheme } from "@mui/material";
import React from "react";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { PopperWrapper } from "../Wrappers";

interface IFormFooterButtonProps {
  onClick: React.MouseEventHandler<HTMLButtonElement>;
  label: string;
  disabled?: boolean;
  isLoading?: boolean;
  loadingButton?: boolean;
  splitButton?: boolean;
  splitButtonHasLoading?: boolean;
  variant?: "text" | "outlined" | "contained";
  color?: "primary" | "secondary" | "error" | "warning" | "info" | "success";
  shouldHide?: boolean;
  hasGap?: boolean;
  options?: IFormFooterButtonProps[];
}

interface IFormFooterButton extends IFormFooterButtonProps {
  optionalKey?: string;
  alignLeft?: boolean;
}

const FormSplitButton = (props: IFormFooterButtonProps) => {
  const { options, disabled, label, shouldHide, hasGap, splitButtonHasLoading, ...button } = props;
  const [open, setOpen] = React.useState(false);
  const anchorRef = React.useRef<HTMLDivElement>(null);

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  const handleClose = (event: Event | React.SyntheticEvent) => {
    if (anchorRef.current?.contains(event.target as HTMLElement)) {
      return;
    }

    setOpen(false);
  };

  return (
    <React.Fragment>
      <ButtonGroup
        variant="contained"
        ref={anchorRef}
        aria-label="Button group with a nested menu"
        disabled={disabled}
        sx={{
          ...(shouldHide && { display: "none" }),
          ...(hasGap && { mr: 2 }),
        }}
      >
        <FormFooterButton label={label} key={label} loadingButton={splitButtonHasLoading} {...button} />
        <Button
          size="small"
          aria-controls={open ? "split-button-menu" : undefined}
          aria-expanded={open ? "true" : undefined}
          aria-label="More Options"
          aria-haspopup="menu"
          onClick={handleToggle}
        >
          <ArrowDropDownIcon />
        </Button>
      </ButtonGroup>
      <PopperWrapper
        open={open}
        anchorEl={anchorRef.current}
        onClose={handleClose}
        placement="top-start"
        zIndex={1500}
        popperProps={{
          open: open,
          sx: {
            width: 150,
          },
        }}
      >
        <Stack>
          {options?.map((button) => (
            <FormFooterButton key={button.label} hasGap={button.hasGap} {...button} />
          ))}
        </Stack>
      </PopperWrapper>
    </React.Fragment>
  );
};

const FormFooterButton = (props: IFormFooterButtonProps) => {
  const {
    label,
    onClick,
    disabled,
    isLoading,
    loadingButton,
    splitButton,
    variant,
    color,
    shouldHide,
    hasGap,
    options,
    splitButtonHasLoading,
  } = props;
  if (splitButton) {
    return (
      <FormSplitButton
        onClick={onClick}
        label={label}
        options={options}
        disabled={disabled}
        isLoading={isLoading}
        shouldHide={shouldHide}
        hasGap={hasGap}
        splitButtonHasLoading={splitButtonHasLoading}
      />
    );
  }
  if (loadingButton) {
    return (
      <Button
        id={`form-footer-loading-button-${label}`}
        variant={variant ?? "contained"}
        color={color ?? "primary"}
        onClick={onClick}
        size="small"
        loading={isLoading}
        disabled={disabled}
        sx={{
          ...(shouldHide && { display: "none" }),
          ...(hasGap && { mr: 2 }),
        }}
      >
        {label}
      </Button>
    );
  }

  return (
    <Button
      id={`form-footer-button-${label}`}
      type="submit"
      variant={variant}
      color={color ?? "primary"}
      disabled={disabled}
      onClick={onClick}
      sx={{
        ...(shouldHide && { display: "none" }),
        ...(hasGap && { mr: 2 }),
      }}
    >
      {label}
    </Button>
  );
};

interface IFormFooterProps {
  buttons: IFormFooterButton[];
  errorTexts?: string[];
}

export const FormFooter = (props: IFormFooterProps) => {
  const theme = useTheme();
  const { buttons, errorTexts } = props;

  const leftButtons = buttons.filter((btn) => btn.alignLeft);
  const rightButtons = buttons.filter((btn) => !btn.alignLeft);

  return (
    <Box
      sx={(theme) => ({
        display: "flex",
        flexDirection: "row",
        py: 2,
        px: 3,
        borderTop: `1px solid ${theme.palette.divider}`,
      })}
    >
      {(errorTexts?.length ?? 0) > 0 && (
        <Stack
          sx={{
            flex: "1",
          }}
        >
          {errorTexts?.map((errorText) => (
            <Typography key={errorText} variant="body1" color={theme.palette.error.main}>
              {errorText}
            </Typography>
          ))}
        </Stack>
      )}
      {leftButtons
        .filter((btn) => btn.alignLeft)
        .map((button) => (
          <FormFooterButton key={button.optionalKey ?? button.label} hasGap={button.hasGap} {...button} />
        ))}
      <Box sx={{ flex: "1 1 auto" }} />
      {rightButtons
        .filter((btn) => !btn.alignLeft)
        .map((button) => (
          <FormFooterButton key={button.optionalKey ?? button.label} hasGap={button.hasGap} {...button} />
        ))}
    </Box>
  );
};
