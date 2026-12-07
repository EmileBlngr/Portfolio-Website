import { Box, Typography } from "@mui/material";

interface SectionTitleProps {
    title: string;
    subtitle?: string;
}

const SectionTitle = ({title, subtitle}: SectionTitleProps) => {
    return (
        <Box sx={{ mb: { xs: 4, md: 5 } }}>
            <Typography variant="h2">{title}</Typography>
            {subtitle && (
                <Typography sx={{ color: 'text.secondary', fontSize: '1.1rem', mt: 1 }}>{subtitle}</Typography>
            )}
        </Box>
    );
};

export default SectionTitle;
