export const getGovernorateById = (id: string, data: any) => {
  return data.governorates.find((gov: any) => gov.id === id);
};

export const getOpportunityById = (id: string, data: any) => {
  for (const gov of data.governorates) {
    const opp = gov.opportunities?.find((o: any) => o.id === id);
    if (opp) return { ...opp, governorateId: gov.id };
  }
  return null;
};

export const filterOpportunitiesByRisk = (opportunities: any[], risk: string) => {
  return opportunities.filter((opp) => opp.risk === risk);
};

export const sortOpportunitiesByROI = (opportunities: any[], descending = true) => {
  return [...opportunities].sort((a, b) =>
    descending ? b.roi - a.roi : a.roi - b.roi
  );
};

export const filterOpportunitiesByCapital = (
  opportunities: any[],
  minCapital: number,
  maxCapital: number
) => {
  return opportunities.filter(
    (opp) => opp.capitalMin <= maxCapital && opp.capitalMax >= minCapital
  );
};

export const searchGovernorates = (query: string, data: any) => {
  const lowerQuery = query.toLowerCase();
  return data.governorates.filter(
    (gov: any) =>
      gov.name.includes(query) ||
      gov.nameEn.toLowerCase().includes(lowerQuery) ||
      gov.id.includes(lowerQuery)
  );
};

export const searchOpportunities = (query: string, data: any) => {
  const lowerQuery = query.toLowerCase();
  const results: any[] = [];

  for (const gov of data.governorates) {
    const opportunities = gov.opportunities?.filter(
      (opp: any) =>
        opp.title.includes(query) ||
        opp.titleEn.toLowerCase().includes(lowerQuery) ||
        opp.description.includes(query) ||
        opp.tags?.some((tag: string) => tag.includes(query))
    ) || [];

    results.push(...opportunities.map((opp: any) => ({ ...opp, governorateId: gov.id })));
  }

  return results;
};

export const calculateGovernorateStats = (governorate: any) => {
  const opportunities = governorate.opportunities || [];
  const avgROI = opportunities.length > 0
    ? opportunities.reduce((sum: number, opp: any) => sum + opp.roi, 0) / opportunities.length
    : 0;

  return {
    totalOpportunities: opportunities.length,
    averageROI: avgROI.toFixed(2),
    totalEmploymentImpact: opportunities.reduce(
      (sum: number, opp: any) => sum + (opp.employmentImpact || 0),
      0
    ),
  };
};

export const clsx = (...classes: (string | boolean | undefined)[]) => {
  return classes.filter((c) => typeof c === 'string').join(' ');
};
