type SalesHomeTexts = {
  calloutTitle: string;
  calloutText: string;
  newDealsTitle: string;
};

// Workspace objects first, getting started hidden, a note and a KPI above the records.
export const buildSalesHomeSpec = (texts: SalesHomeTexts) => ({
  slots: {
    'nav.sections': [
      { id: 'nav-workspace', kind: 'host', component: 'NavWorkspace' },
      { id: 'nav-favorites', kind: 'host', component: 'NavFavorites' },
      { id: 'nav-opened', kind: 'host', component: 'NavOpenedRecords' },
    ],
    'records.header': [
      { id: 'records-header', kind: 'host', component: 'RecordIndexHeader' },
      {
        id: 'weekly-focus',
        kind: 'host',
        component: 'Callout',
        props: { title: texts.calloutTitle, text: texts.calloutText },
      },
    ],
    'records.main': [
      { id: 'new-deals', kind: 'widget', widget: 'new-deals' },
      { id: 'records', kind: 'host', component: 'RecordIndexTable' },
    ],
  },
  widgets: {
    'new-deals': {
      components: [
        {
          id: 'root',
          component: 'Kpi',
          label: texts.newDealsTitle,
          value: { '@path': '/count' },
        },
      ],
      dataModel: {
        count: { '@capability': 'opportunities.count', args: { stage: 'NEW' } },
      },
    },
  },
});
