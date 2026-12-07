import { useState } from "react";
import { Box, Container, Drawer, IconButton, Link, List, ListItemButton, ListItemText, styled } from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { useLanguage } from "../lang/LanguageContext.ts";
import type { NavigationId } from "../interface/IContent.ts";
import LanguageSwitch from "./LanguageSwitch.tsx";

const navigationIds: NavigationId[] = ['approach', 'evolution', 'missions', 'skills', 'education', 'contact'];

const HeaderBox = styled('header')(({ theme }) => ({
    position: 'sticky',
    top: 0,
    zIndex: theme.zIndex.appBar,
    backgroundColor: theme.palette.background.default,
    borderBottom: `1px solid ${theme.palette.divider}`,
}));

const HeaderContent = styled(Container)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(2),
    minHeight: 64,
}));

const Brand = styled(Link)(({ theme }) => ({
    fontWeight: 800,
    color: theme.palette.text.primary,
    textDecoration: 'none',
}));

const NavigationLink = styled(Link)(({ theme }) => ({
    fontSize: '0.9rem',
    fontWeight: 500,
    color: theme.palette.text.secondary,
    textDecoration: 'none',
    '&:hover': {
        color: theme.palette.primary.main,
    },
}));

const Header = () => {
    const { content } = useLanguage();
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <HeaderBox>
            <HeaderContent maxWidth="lg">
                <Brand href="#home">Emile Boulanger</Brand>

                <Box component="nav" sx={{ display: { xs: 'none', md: 'flex' }, gap: 3 }}>
                    {navigationIds.map(id => (
                        <NavigationLink key={id} href={`#${id}`}>{content.navigation[id]}</NavigationLink>
                    ))}
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <LanguageSwitch />
                    <IconButton
                        onClick={() => setMenuOpen(true)}
                        aria-label={content.menu.open}
                        aria-expanded={menuOpen}
                        sx={{ display: { md: 'none' }, color: 'text.primary' }}
                    >
                        <MenuIcon />
                    </IconButton>
                </Box>
            </HeaderContent>

            <Drawer anchor="top" open={menuOpen} onClose={() => setMenuOpen(false)}>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 1 }}>
                    <IconButton onClick={() => setMenuOpen(false)} aria-label={content.menu.close}>
                        <CloseIcon />
                    </IconButton>
                </Box>
                <List component="nav" sx={{ pb: 2 }}>
                    {navigationIds.map(id => (
                        <ListItemButton key={id} component="a" href={`#${id}`} onClick={() => setMenuOpen(false)}>
                            <ListItemText primary={content.navigation[id]} />
                        </ListItemButton>
                    ))}
                </List>
            </Drawer>
        </HeaderBox>
    );
};

export default Header;
