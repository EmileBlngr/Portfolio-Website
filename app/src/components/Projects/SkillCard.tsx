import React from "react";
import Chip from "@mui/material/Chip";
import { styled, Theme, Tooltip, Zoom } from "@mui/material";

interface SkillCardProps {
    masterLevel: number;
    label: string | React.JSX.Element;
    icon?: React.JSX.Element;
    tooltip?: string | React.JSX.Element;
}

const CustomChip = styled(Chip)(({ theme }: { theme: Theme }) => ({
    boxShadow: theme.shadows[1],
  }));
  

const SkillCard = ({masterLevel, label, icon, tooltip}: SkillCardProps) => {
    const cardBgColor = (masterLevel: number) => {
        switch (masterLevel) {
            case 0:
                return "#1e3885"
            case 1:
                return "#035720"
            case 2:
                return "#008215"
            case 3:
                return "#00BB20"
        }
    }

    const cardTextColor = (masterLevel: number) => {
        switch (masterLevel) {
            case 0:
                return "#FFFFFF"
            case 1:
                return "#AAF6B8"
            case 2:
                return "#BEFFCA"
            case 3:
                return "#FEFEFE"
        }
    }

    const skillCardStyle = {
        bgcolor:cardBgColor(masterLevel), 
        color:cardTextColor(masterLevel), 
        fontWeight: 600,
        height: 38,
        padding: 1,
        marginRight: masterLevel ? 0.5 : 3,
        marginTop: 1
    }

    return(
        <div>
            <Tooltip slots={{ transition: Zoom }} title={tooltip ? tooltip : label} placement="top">
                <CustomChip 
                    sx={{ ...skillCardStyle }} 
                    label={label} 
                    icon={icon}
                />
            </Tooltip>
            
        </div>
    );
}

export default SkillCard;