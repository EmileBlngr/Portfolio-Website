import { Box, Button, Link, styled, Typography } from "@mui/material";
import { useLanguage } from "../../lang/LanguageContext.ts";
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import contact from "../../data/contact.ts";

const ContactBox = styled('div')(({ theme }) => ({
    display: 'grid',
    gap: theme.spacing(4),
    alignItems: 'center',
    padding: theme.spacing(3.5),
    borderRadius: theme.shape.borderRadius,
    color: theme.palette.primary.contrastText,
    backgroundColor: theme.palette.primary.main,
    [theme.breakpoints.up('md')]: {
        gridTemplateColumns: '1.2fr 1fr',
        gap: theme.spacing(6),
        padding: theme.spacing(6),
    },
}));

const Badge = styled('span')(({ theme }) => ({
    display: 'inline-flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    padding: theme.spacing(0.75, 1.5),
    borderRadius: theme.shape.borderRadius,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    fontSize: '0.9rem',
    fontWeight: 600,
}));

const Availability = styled(Badge)({
    '&::before': {
        content: '""',
        flexShrink: 0,
        width: 8,
        height: 8,
        borderRadius: '50%',
        backgroundColor: '#7ee2a8',
    },
});

const ContactLink = styled(Link)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: theme.spacing(2),
    padding: theme.spacing(1.75, 0),
    color: 'inherit',
    textDecoration: 'none',
    '& + &': {
        borderTop: '1px solid rgba(255, 255, 255, 0.2)',
    },
    '& span:first-of-type': {
        fontSize: '0.8rem',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        opacity: 0.75,
    },
    '& span:last-of-type': {
        fontWeight: 700,
        overflowWrap: 'anywhere',
        textAlign: 'right',
    },
    '&:hover span:last-of-type': {
        textDecoration: 'underline',
    },
}));

const Contact = () => {
    const { content } = useLanguage();
    const text = content.contactSection;

    const links = [
        { label: text.email, value: contact.email, href: `mailto:${contact.email}` },
        { label: text.phone, value: contact.phone, href: `tel:+33${contact.phone.replace(/\s/g, '').slice(1)}` },
        { label: text.linkedin, value: 'in/emileboulanger →', href: contact.linkedin },
        { label: text.github, value: 'EmileBlngr →', href: contact.github },
    ];

    return (
        <ContactBox>
            <div>
                <Typography variant="h2" sx={{ mb: 1.5 }}>{content.sections.contact}</Typography>
                <Typography sx={{ fontSize: '1.1rem', opacity: 0.9, mb: 3 }}>{text.lead}</Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    <Availability>{content.hero.availability}</Availability>
                    <Badge><LocationOnOutlinedIcon sx={{ fontSize: 18 }} />{text.location}</Badge>
                </Box>
            </div>
            <div>
                {links.map(link => (
                    <ContactLink
                        key={link.label}
                        href={link.href}
                        {...(link.href.startsWith('http') && { target: '_blank', rel: 'noopener' })}
                    >
                        <span>{link.label}</span>
                        <span>{link.value}</span>
                    </ContactLink>
                ))}
                <Button
                    href={contact.resume}
                    target="_blank"
                    fullWidth
                    sx={{ mt: 3, py: 1.25, fontWeight: 700, color: 'primary.main', bgcolor: 'background.paper', '&:hover': { bgcolor: 'primary.light' } }}
                >
                    {content.hero.resume}
                </Button>
            </div>
        </ContactBox>
    );
};

export default Contact;
