import React from 'react';
import { IconButton, IconButtonProps, styled } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

interface CloseButtonProps extends Omit<IconButtonProps, 'onClick'> {
  onClick: () => void;
}

const StyledIconButton = styled(IconButton)(({ theme }) => ({
  position: 'absolute',
  right: theme.spacing(2),
  top: theme.spacing(2),
  color: theme.palette.text.primary,
  backgroundColor: theme.palette.background.surface,
  '&:hover': {
    backgroundColor: theme.palette.divider,
  }
}));

const CloseButton: React.FC<CloseButtonProps> = ({ onClick, ...props }) => {
  return (
    <StyledIconButton
      aria-label="close"
      onClick={onClick}
      size="small"
      {...props}
    >
      <CloseIcon />
    </StyledIconButton>
  );
};

export default CloseButton;
