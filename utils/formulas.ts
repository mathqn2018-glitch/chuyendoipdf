// Formula library data
export interface Formula {
    id: string;
    category: string;
    name: string;
    latex: string;
    description: string;
    variables: { symbol: string; meaning: string }[];
    example?: string;
}

export const FORMULA_LIBRARY: Formula[] = [
    // Đại số
    {
        id: 'quadratic',
        category: 'Đại số',
        name: 'Công thức nghiệm phương trình bậc 2',
        latex: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
        description: 'Nghiệm của phương trình ax² + bx + c = 0',
        variables: [
            { symbol: 'a, b, c', meaning: 'Hệ số của phương trình' },
            { symbol: 'Δ = b² - 4ac', meaning: 'Biệt thức' },
        ],
        example: 'x² - 5x + 6 = 0 → x = 2 hoặc x = 3',
    },
    {
        id: 'binomial',
        category: 'Đại số',
        name: 'Khai triển nhị thức Newton',
        latex: '(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k',
        description: 'Khai triển (a + b)^n',
        variables: [
            { symbol: 'n', meaning: 'Số mũ' },
            { symbol: 'C(n,k)', meaning: 'Tổ hợp chập k của n' },
        ],
    },

    // Giải tích
    {
        id: 'derivative_power',
        category: 'Giải tích',
        name: 'Đạo hàm hàm lũy thừa',
        latex: '(x^n)\' = nx^{n-1}',
        description: 'Đạo hàm của x^n',
        variables: [
            { symbol: 'n', meaning: 'Số mũ (hằng số)' },
        ],
        example: '(x³)\' = 3x²',
    },
    {
        id: 'derivative_product',
        category: 'Giải tích',
        name: 'Đạo hàm tích',
        latex: '(uv)\' = u\'v + uv\'',
        description: 'Đạo hàm của tích hai hàm',
        variables: [
            { symbol: 'u, v', meaning: 'Các hàm số' },
        ],
    },
    {
        id: 'derivative_quotient',
        category: 'Giải tích',
        name: 'Đạo hàm thương',
        latex: '\\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}',
        description: 'Đạo hàm của thương hai hàm',
        variables: [
            { symbol: 'u, v', meaning: 'Các hàm số (v ≠ 0)' },
        ],
    },
    {
        id: 'integral_power',
        category: 'Giải tích',
        name: 'Tích phân hàm lũy thừa',
        latex: '\\int x^n dx = \\frac{x^{n+1}}{n+1} + C',
        description: 'Tích phân của x^n (n ≠ -1)',
        variables: [
            { symbol: 'n', meaning: 'Số mũ (n ≠ -1)' },
            { symbol: 'C', meaning: 'Hằng số tích phân' },
        ],
    },
    {
        id: 'integral_parts',
        category: 'Giải tích',
        name: 'Tích phân từng phần',
        latex: '\\int u dv = uv - \\int v du',
        description: 'Công thức tích phân từng phần',
        variables: [
            { symbol: 'u, v', meaning: 'Các hàm số' },
        ],
    },

    // Lượng giác
    {
        id: 'pythagoras_trig',
        category: 'Lượng giác',
        name: 'Công thức Pythagore lượng giác',
        latex: '\\sin^2 x + \\cos^2 x = 1',
        description: 'Hệ thức cơ bản giữa sin và cos',
        variables: [
            { symbol: 'x', meaning: 'Góc (radian hoặc độ)' },
        ],
    },
    {
        id: 'sin_sum',
        category: 'Lượng giác',
        name: 'Sin của tổng',
        latex: '\\sin(a + b) = \\sin a \\cos b + \\cos a \\sin b',
        description: 'Công thức cộng sin',
        variables: [
            { symbol: 'a, b', meaning: 'Các góc' },
        ],
    },
    {
        id: 'cos_sum',
        category: 'Lượng giác',
        name: 'Cos của tổng',
        latex: '\\cos(a + b) = \\cos a \\cos b - \\sin a \\sin b',
        description: 'Công thức cộng cos',
        variables: [
            { symbol: 'a, b', meaning: 'Các góc' },
        ],
    },
    {
        id: 'double_angle_sin',
        category: 'Lượng giác',
        name: 'Sin góc đôi',
        latex: '\\sin 2x = 2\\sin x \\cos x',
        description: 'Công thức góc đôi cho sin',
        variables: [
            { symbol: 'x', meaning: 'Góc' },
        ],
    },
    {
        id: 'double_angle_cos',
        category: 'Lượng giác',
        name: 'Cos góc đôi',
        latex: '\\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x',
        description: 'Công thức góc đôi cho cos (3 dạng)',
        variables: [
            { symbol: 'x', meaning: 'Góc' },
        ],
    },

    // Hình học
    {
        id: 'circle_area',
        category: 'Hình học',
        name: 'Diện tích hình tròn',
        latex: 'S = \\pi r^2',
        description: 'Diện tích hình tròn bán kính r',
        variables: [
            { symbol: 'r', meaning: 'Bán kính' },
            { symbol: 'π', meaning: 'Hằng số Pi ≈ 3.14159' },
        ],
    },
    {
        id: 'sphere_volume',
        category: 'Hình học',
        name: 'Thể tích hình cầu',
        latex: 'V = \\frac{4}{3}\\pi r^3',
        description: 'Thể tích hình cầu bán kính r',
        variables: [
            { symbol: 'r', meaning: 'Bán kính' },
        ],
    },
    {
        id: 'distance_2d',
        category: 'Hình học',
        name: 'Khoảng cách 2 điểm (2D)',
        latex: 'd = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}',
        description: 'Khoảng cách giữa hai điểm trong mặt phẳng',
        variables: [
            { symbol: '(x₁, y₁)', meaning: 'Tọa độ điểm thứ nhất' },
            { symbol: '(x₂, y₂)', meaning: 'Tọa độ điểm thứ hai' },
        ],
    },

    // Xác suất
    {
        id: 'combination',
        category: 'Xác suất',
        name: 'Tổ hợp',
        latex: 'C(n, k) = \\binom{n}{k} = \\frac{n!}{k!(n-k)!}',
        description: 'Số cách chọn k phần tử từ n phần tử (không quan tâm thứ tự)',
        variables: [
            { symbol: 'n', meaning: 'Tổng số phần tử' },
            { symbol: 'k', meaning: 'Số phần tử được chọn' },
        ],
    },
    {
        id: 'permutation',
        category: 'Xác suất',
        name: 'Hoán vị',
        latex: 'P(n, k) = \\frac{n!}{(n-k)!}',
        description: 'Số cách chọn k phần tử từ n phần tử (có quan tâm thứ tự)',
        variables: [
            { symbol: 'n', meaning: 'Tổng số phần tử' },
            { symbol: 'k', meaning: 'Số phần tử được chọn' },
        ],
    },
    {
        id: 'probability',
        category: 'Xác suất',
        name: 'Xác suất cổ điển',
        latex: 'P(A) = \\frac{|A|}{|\\Omega|}',
        description: 'Xác suất của biến cố A',
        variables: [
            { symbol: '|A|', meaning: 'Số kết quả thuận lợi' },
            { symbol: '|Ω|', meaning: 'Tổng số kết quả có thể' },
        ],
    },
];

// Get formulas by category
export const getFormulasByCategory = (category: string): Formula[] => {
    return FORMULA_LIBRARY.filter(f => f.category === category);
};

// Get all categories
export const getAllCategories = (): string[] => {
    return Array.from(new Set(FORMULA_LIBRARY.map(f => f.category)));
};

// Search formulas
export const searchFormulas = (query: string): Formula[] => {
    const lowerQuery = query.toLowerCase();
    return FORMULA_LIBRARY.filter(f =>
        f.name.toLowerCase().includes(lowerQuery) ||
        f.description.toLowerCase().includes(lowerQuery) ||
        f.category.toLowerCase().includes(lowerQuery)
    );
};
