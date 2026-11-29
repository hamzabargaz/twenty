import { useLingui } from '@lingui/react';
import { styled } from '@linaria/react';
import { type WidgetRendererProps } from '@tailo/react';
import { themeCssVariables } from 'twenty-ui/theme';

type TailoKpiWidgetProps = WidgetRendererProps;

const StyledKpi = styled.div`
  align-items: baseline;
  border-bottom: 1px solid ${themeCssVariables.border.color.light};
  display: flex;
  gap: ${themeCssVariables.spacing[3]};
  padding-block: ${themeCssVariables.spacing[3]};
  padding-inline: ${themeCssVariables.spacing[3]};
`;

const StyledValue = styled.span`
  color: ${themeCssVariables.font.color.primary};
  font-size: ${themeCssVariables.font.size.xl};
  font-weight: ${themeCssVariables.font.weight.semiBold};
`;

const StyledLabel = styled.span`
  color: ${themeCssVariables.font.color.tertiary};
  font-size: ${themeCssVariables.font.size.sm};
`;

// Stand-in for the real KPI renderer (#25): one number with its title.
export const TailoKpiWidget = ({ widget, data }: TailoKpiWidgetProps) => {
  const { i18n } = useLingui();
  const value =
    typeof data === 'number'
      ? new Intl.NumberFormat(i18n.locale).format(data)
      : '–';

  return (
    <StyledKpi>
      <StyledValue>{value}</StyledValue>
      {widget.title && <StyledLabel>{widget.title}</StyledLabel>}
    </StyledKpi>
  );
};
