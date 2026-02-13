import { useState, useMemo } from 'react';
import { TONNAGE_PRICING, DEFAULT_LABOR_RATE, MARGIN_PERCENTAGE } from '../pricingData';

export const useQuoteCalculator = () => {
    const [tonnage, setTonnage] = useState('2.5');
    const [equipmentCost, setEquipmentCost] = useState(TONNAGE_PRICING['2.5'].min);
    const [laborRate, setLaborRate] = useState(DEFAULT_LABOR_RATE);
    const [ductCost, setDuctCost] = useState(0);
    const [materialsCost, setMaterialsCost] = useState(0);

    // New State for Feedback
    const [margin, setMargin] = useState(36); // Default 36%
    const [includeWarranty, setIncludeWarranty] = useState(false);
    const [warrantyCost, setWarrantyCost] = useState(0);

    const breakdown = useMemo(() => {
        const tons = parseFloat(tonnage);
        const laborHours = tons * 8;
        const laborCost = laborHours * laborRate;

        // Service/Warranty Logic
        // If warranty is included, use the manual warrantyCost input. Otherwise 0.
        const serviceLaborCost = includeWarranty ? parseFloat(warrantyCost) : 0;

        const totalCost = parseFloat(equipmentCost) + laborCost + serviceLaborCost + parseFloat(ductCost) + parseFloat(materialsCost);

        // Margin calculation: Price = Cost / (1 - Margin%)
        // safe guard against 100% margin (divide by zero)
        const marginDecimal = parseFloat(margin) / 100;
        const safeMargin = marginDecimal >= 0.99 ? 0.99 : marginDecimal;

        const salePrice = totalCost / (1 - safeMargin);
        const grossProfit = salePrice - totalCost;

        return {
            tonnage: tons,
            laborHours,
            laborCost,
            serviceLaborCost,
            totalCost,
            salePrice,
            grossProfit
        };
    }, [tonnage, equipmentCost, laborRate, ductCost, materialsCost, margin, includeWarranty, warrantyCost]);

    return {
        tonnage,
        setTonnage,
        equipmentCost,
        setEquipmentCost,
        laborRate,
        setLaborRate,
        ductCost,
        setDuctCost,
        materialsCost,
        setMaterialsCost,
        margin,
        setMargin,
        includeWarranty,
        setIncludeWarranty,
        warrantyCost,
        setWarrantyCost,
        breakdown
    };
};
