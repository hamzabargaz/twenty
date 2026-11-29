import { styled } from '@linaria/react';
import { IconSparkles } from 'twenty-ui/icon';
import { themeCssVariables } from 'twenty-ui/theme';

type TailoCalloutProps = {
  title?: string;
  text: string;
};

const StyledCallout = styled.div`
  align-items: flex-start;
  background: ${themeCssVariables.background.secondary};
  border-bottom: 1px solid ${themeCssVariables.border.color.light};
  color: ${themeCssVariables.font.color.secondary};
  display: flex;
  font-size: ${themeCssVariables.font.size.sm};
  gap: ${themeCssVariables.spacing[2]};
  padding-block: ${themeCssVariables.spacing[2]};
  padding-inline: ${themeCssVariables.spacing[3]};
`;

const StyledTitle = styled.span`
  color: ${themeCssVariables.font.color.primary};
  font-weight: ${themeCssVariables.font.weight.semiBold};
  margin-inline-end: ${themeCssVariables.spacing[1]};
`;

export const TailoCallout = ({ title, text }: TailoCalloutProps) => (
  <StyledCallout>
    <IconSparkles size={16} />
    <span>
      {title && <StyledTitle>{title}</StyledTitle>}
      {text}
    </span>
  </StyledCallout>
);
