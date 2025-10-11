import { Box, BoxProps, Skeleton } from "@mui/material";

interface IActivitiesLoaderProps extends BoxProps {
  isLoading: boolean;
}
export const ActivitiesLoader = (props: IActivitiesLoaderProps) => {
  const { isLoading, children } = props;
  if (isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          gap: 2,
          width: "100%",
        }}
      >
        <Skeleton
          animation="wave"
          width={300}
          height={150}
          sx={{
            transform: "scale(1)",
          }}
        />
        <Skeleton
          animation="wave"
          width={300}
          height={150}
          sx={{
            transform: "scale(1)",
          }}
        />
        <Skeleton
          animation="wave"
          width={300}
          height={150}
          sx={{
            transform: "scale(1)",
          }}
        />
      </Box>
    );
  }
  return <>{children}</>;
};
