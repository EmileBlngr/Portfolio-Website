import { Chip, styled } from "@mui/material";

const Tag = styled(Chip)(({ theme }) => ({
    height: 26,
    fontSize: '0.8rem',
    backgroundColor: theme.palette.background.default,
    border: `1px solid ${theme.palette.divider}`,
}));

export default Tag;
