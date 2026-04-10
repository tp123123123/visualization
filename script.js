// 全局变量
let mainChart = null;
let temperatureData = [];

// 你提供的真实 C-LAPT 数据（1850-2015年全球表观温度距平）
function loadRealData() {
    // 直接从你提供的文本数据构建数组
    const rawData = [
        {year: 1850, temperature: -0.432},
        {year: 1851, temperature: -0.251},
        {year: 1852, temperature: -0.308},
        {year: 1853, temperature: -0.343},
        {year: 1854, temperature: -0.328},
        {year: 1855, temperature: -0.510},
        {year: 1856, temperature: -0.529},
        {year: 1857, temperature: -0.546},
        {year: 1858, temperature: -0.356},
        {year: 1859, temperature: -0.167},
        {year: 1860, temperature: -0.387},
        {year: 1861, temperature: -0.378},
        {year: 1862, temperature: -0.547},
        {year: 1863, temperature: -0.295},
        {year: 1864, temperature: -0.489},
        {year: 1865, temperature: -0.371},
        {year: 1866, temperature: -0.441},
        {year: 1867, temperature: -0.485},
        {year: 1868, temperature: -0.391},
        {year: 1869, temperature: -0.327},
        {year: 1870, temperature: -0.253},
        {year: 1871, temperature: -0.396},
        {year: 1872, temperature: -0.081},
        {year: 1873, temperature: -0.249},
        {year: 1874, temperature: -0.281},
        {year: 1875, temperature: -0.668},
        {year: 1876, temperature: -0.408},
        {year: 1877, temperature: -0.247},
        {year: 1878, temperature: -0.029},
        {year: 1879, temperature: -0.460},
        {year: 1880, temperature: -0.569},
        {year: 1881, temperature: -0.568},
        {year: 1882, temperature: -0.521},
        {year: 1883, temperature: -0.646},
        {year: 1884, temperature: -0.799},
        {year: 1885, temperature: -0.622},
        {year: 1886, temperature: -0.634},
        {year: 1887, temperature: -0.595},
        {year: 1888, temperature: -0.528},
        {year: 1889, temperature: -0.530},
        {year: 1890, temperature: -0.473},
        {year: 1891, temperature: -0.601},
        {year: 1892, temperature: -0.562},
        {year: 1893, temperature: -0.566},
        {year: 1894, temperature: -0.390},
        {year: 1895, temperature: -0.396},
        {year: 1896, temperature: -0.346},
        {year: 1897, temperature: -0.338},
        {year: 1898, temperature: -0.396},
        {year: 1899, temperature: -0.164},
        {year: 1900, temperature: -0.142},
        {year: 1901, temperature: -0.115},
        {year: 1902, temperature: -0.400},
        {year: 1903, temperature: -0.475},
        {year: 1904, temperature: -0.490},
        {year: 1905, temperature: -0.318},
        {year: 1906, temperature: -0.211},
        {year: 1907, temperature: -0.635},
        {year: 1908, temperature: -0.515},
        {year: 1909, temperature: -0.568},
        {year: 1910, temperature: -0.457},
        {year: 1911, temperature: -0.478},
        {year: 1912, temperature: -0.672},
        {year: 1913, temperature: -0.454},
        {year: 1914, temperature: -0.239},
        {year: 1915, temperature: -0.239},
        {year: 1916, temperature: -0.510},
        {year: 1917, temperature: -0.778},
        {year: 1918, temperature: -0.516},
        {year: 1919, temperature: -0.416},
        {year: 1920, temperature: -0.443},
        {year: 1921, temperature: -0.153},
        {year: 1922, temperature: -0.343},
        {year: 1923, temperature: -0.299},
        {year: 1924, temperature: -0.428},
        {year: 1925, temperature: -0.186},
        {year: 1926, temperature: -0.114},
        {year: 1927, temperature: -0.200},
        {year: 1928, temperature: -0.259},
        {year: 1929, temperature: -0.567},
        {year: 1930, temperature: -0.119},
        {year: 1931, temperature: -0.111},
        {year: 1932, temperature: -0.092},
        {year: 1933, temperature: -0.342},
        {year: 1934, temperature: -0.079},
        {year: 1935, temperature: -0.170},
        {year: 1936, temperature: -0.142},
        {year: 1937, temperature: -0.006},
        {year: 1938, temperature: 0.151},
        {year: 1939, temperature: 0.009},
        {year: 1940, temperature: 0.063},
        {year: 1941, temperature: 0.054},
        {year: 1942, temperature: 0.019},
        {year: 1943, temperature: 0.067},
        {year: 1944, temperature: 0.173},
        {year: 1945, temperature: -0.142},
        {year: 1946, temperature: -0.158},
        {year: 1947, temperature: -0.051},
        {year: 1948, temperature: 0.001},
        {year: 1949, temperature: -0.141},
        {year: 1950, temperature: -0.351},
        {year: 1951, temperature: -0.103},
        {year: 1952, temperature: -0.095},
        {year: 1953, temperature: 0.068},
        {year: 1954, temperature: -0.193},
        {year: 1955, temperature: -0.264},
        {year: 1956, temperature: -0.577},
        {year: 1957, temperature: -0.119},
        {year: 1958, temperature: 0.042},
        {year: 1959, temperature: 0.014},
        {year: 1960, temperature: -0.086},
        {year: 1961, temperature: -0.074},
        {year: 1962, temperature: 0.030},
        {year: 1963, temperature: 0.005},
        {year: 1964, temperature: -0.391},
        {year: 1965, temperature: -0.250},
        {year: 1966, temperature: -0.166},
        {year: 1967, temperature: -0.215},
        {year: 1968, temperature: -0.234},
        {year: 1969, temperature: -0.207},
        {year: 1970, temperature: -0.188},
        {year: 1971, temperature: -0.283},
        {year: 1972, temperature: -0.303},
        {year: 1973, temperature: 0.136},
        {year: 1974, temperature: -0.356},
        {year: 1975, temperature: -0.080},
        {year: 1976, temperature: -0.423},
        {year: 1977, temperature: 0.088},
        {year: 1978, temperature: -0.106},
        {year: 1979, temperature: 0.057},
        {year: 1980, temperature: 0.184},
        {year: 1981, temperature: 0.409},
        {year: 1982, temperature: 0.036},
        {year: 1983, temperature: 0.403},
        {year: 1984, temperature: -0.056},
        {year: 1985, temperature: 0.057},
        {year: 1986, temperature: 0.189},
        {year: 1987, temperature: 0.381},
        {year: 1988, temperature: 0.415},
        {year: 1989, temperature: 0.305},
        {year: 1990, temperature: 0.638},
        {year: 1991, temperature: 0.486},
        {year: 1992, temperature: 0.223},
        {year: 1993, temperature: 0.308},
        {year: 1994, temperature: 0.492},
        {year: 1995, temperature: 0.768},
        {year: 1996, temperature: 0.413},
        {year: 1997, temperature: 0.713},
        {year: 1998, temperature: 0.990},
        {year: 1999, temperature: 0.749},
        {year: 2000, temperature: 0.628},
        {year: 2001, temperature: 0.878},
        {year: 2002, temperature: 0.983},
        {year: 2003, temperature: 1.016},
        {year: 2004, temperature: 0.837},
        {year: 2005, temperature: 1.152},
        {year: 2006, temperature: 1.092},
        {year: 2007, temperature: 1.075},
        {year: 2008, temperature: 0.903},
        {year: 2009, temperature: 1.035},
        {year: 2010, temperature: 1.189},
        {year: 2011, temperature: 0.877},
        {year: 2012, temperature: 1.131},
        {year: 2013, temperature: 1.102},
        {year: 2014, temperature: 1.163},
        {year: 2015, temperature: 1.528}
    ];
    
    temperatureData = rawData.map(item => ({
        year: item.year,
        temperature: item.temperature
    }));
    
    // 计算十年移动平均
    for (let i = 0; i < temperatureData.length; i++) {
        let sum = 0;
        let count = 0;
        for (let j = Math.max(0, i - 5); j <= Math.min(temperatureData.length - 1, i + 4); j++) {
            sum += temperatureData[j].temperature;
            count++;
        }
        temperatureData[i].movingAvg = parseFloat((sum / count).toFixed(3));
    }
    
    console.log('数据加载成功，共', temperatureData.length, '条记录');
    console.log('年份范围：', temperatureData[0].year, '-', temperatureData[temperatureData.length-1].year);
    console.log('温度距平范围：', 
        Math.min(...temperatureData.map(d => d.temperature)), '°C 到',
        Math.max(...temperatureData.map(d => d.temperature)), '°C');
    
    return true;
}

// 更新统计信息
function updateStatistics(data, startYear, endYear) {
    const filteredData = data.filter(d => d.year >= startYear && d.year <= endYear);
    
    if (filteredData.length === 0) return;
    
    // 计算趋势（首尾温差）
    const firstTemp = filteredData[0].temperature;
    const lastTemp = filteredData[filteredData.length - 1].temperature;
    const trend = lastTemp - firstTemp;
    const trendText = trend > 0 ? `上升 ${trend.toFixed(2)}°C` : `下降 ${Math.abs(trend).toFixed(2)}°C`;
    document.getElementById('trend').innerHTML = trend > 0 ? `📈 ${trendText}` : `📉 ${trendText}`;
    
    // 最暖年份
    const warmest = filteredData.reduce((max, d) => d.temperature > max.temperature ? d : max, filteredData[0]);
    document.getElementById('warmestYear').innerHTML = `${warmest.year}: ${warmest.temperature.toFixed(3)}°C`;
    
    // 最冷年份
    const coldest = filteredData.reduce((min, d) => d.temperature < min.temperature ? d : min, filteredData[0]);
    document.getElementById('coldestYear').innerHTML = `${coldest.year}: ${coldest.temperature.toFixed(3)}°C`;
    
    // 平均距平
    const avgTemp = filteredData.reduce((sum, d) => sum + d.temperature, 0) / filteredData.length;
    document.getElementById('avgTemp').innerHTML = `${avgTemp.toFixed(3)}°C`;
}

// 获取颜色方案
function getColorScheme(theme) {
    const schemes = {
        cool: ['#4575b4', '#74add1', '#abd9e9', '#e0f3f8', '#fee090', '#fdae61', '#f46d43', '#d73027'],
        warm: ['#313695', '#4575b4', '#74add1', '#abd9e9', '#fee090', '#fdae61', '#f46d43', '#a50026'],
        contrast: ['#053061', '#2166ac', '#4393c3', '#92c5de', '#f4a582', '#d6604d', '#b2182b', '#67001f']
    };
    return schemes[theme] || schemes.cool;
}

// 更新图表
function updateChart() {
    const viewMode = document.getElementById('viewMode').value;
    const colorTheme = document.getElementById('colorTheme').value;
    const rangeInput = document.getElementById('yearRange');
    
    // 获取选中的年份范围
    let startYear = 1850;
    let endYear = parseInt(rangeInput.value);
    let filteredData = temperatureData.filter(d => d.year >= startYear && d.year <= endYear);
    
    // 如果没有数据，使用全部数据
    if (filteredData.length === 0) {
        filteredData = temperatureData;
        endYear = 2015;
    }
    
    // 准备系列数据
    let seriesData = [];
    let seriesName = '';
    
    if (viewMode === 'temperature') {
        seriesData = filteredData.map(d => [d.year, d.temperature]);
        seriesName = '年温度距平';
    } else {
        seriesData = filteredData.map(d => [d.year, d.movingAvg]);
        seriesName = '十年移动平均';
    }
    
    const colorScheme = getColorScheme(colorTheme);
    
    const option = {
        title: {
            text: viewMode === 'temperature' ? '全球表观温度距平变化 (1850-2015)' : '全球表观温度距平 - 十年移动平均',
            left: 'center',
            top: 0,
            textStyle: { fontSize: 16, fontWeight: 'normal' }
        },
        tooltip: {
            trigger: 'axis',
            formatter: function(params) {
                if (params && params[0]) {
                    const year = params[0].axisValue;
                    const temp = params[0].value[1];
                    const baseline = 1961-1990;
                    return `<strong>📅 年份: ${year}</strong><br/>🌡️ 温度距平: ${temp.toFixed(3)}°C<br/>📊 相对于1961-1990年平均`;
                }
                return '';
            },
            axisPointer: { type: 'shadow' }
        },
        grid: {
            left: '8%',
            right: '8%',
            bottom: '12%',
            top: '15%',
            containLabel: true
        },
        xAxis: {
            type: 'value',
            name: '年份',
            nameLocation: 'middle',
            nameGap: 35,
            min: 1850,
            max: 2015,
            axisLabel: { 
                rotate: 45, 
                interval: 20,
                formatter: function(value) {
                    return Math.round(value);
                }
            },
            splitLine: { show: false }
        },
        yAxis: {
            type: 'value',
            name: '温度距平 (°C)',
            nameLocation: 'middle',
            nameGap: 45,
            min: -1.0,
            max: 1.8,
            axisLabel: { 
                formatter: '{value}°C'
            },
            splitLine: { lineStyle: { type: 'dashed' } }
        },
        dataZoom: [
            {
                type: 'inside',
                start: 0,
                end: 100,
                zoomOnMouseWheel: true,
                moveOnMouseMove: true,
                minValueSpan: 10
            },
            {
                show: true,
                type: 'slider',
                bottom: '5%',
                start: 0,
                end: 100,
                minValueSpan: 10,
                labelFormatter: function(value) { 
                    return Math.round(value); 
                }
            }
        ],
        series: [{
            name: seriesName,
            type: 'line',
            data: seriesData,
            smooth: false,
            symbol: 'circle',
            symbolSize: 3,
            lineStyle: { 
                width: 2.5, 
                color: colorScheme[6],
                shadowBlur: 10,
                shadowColor: 'rgba(0,0,0,0.2)'
            },
            areaStyle: {
                opacity: 0.3,
                color: {
                    type: 'linear',
                    x: 0, y: 0, x2: 0, y2: 1,
                    colorStops: [
                        { offset: 0, color: colorScheme[6] },
                        { offset: 1, color: colorScheme[0] }
                    ]
                }
            },
            emphasis: { 
                focus: 'series',
                scale: true
            },
            markPoint: {
                data: [
                    { type: 'max', name: '历史最高温距平', symbolSize: 60 },
                    { type: 'min', name: '历史最低温距平', symbolSize: 60 }
                ],
                symbolSize: 50,
                label: { formatter: '{c}°C' }
            },
            markLine: {
                data: [
                    { 
                        yAxis: 0,
                        name: '基准线 (1961-1990平均)',
                        lineStyle: { color: '#ff6b6b', width: 2, type: 'dashed' }
                    },
                    { 
                        type: 'average', 
                        name: '平均值',
                        lineStyle: { color: '#888', width: 1.5, type: 'dotted' }
                    }
                ],
                label: { formatter: '{c}°C' }
            }
        }],
        toolbox: {
            feature: {
                saveAsImage: { title: '保存为图片' },
                restore: { title: '重置视图' },
                dataZoom: { title: { zoom: '区域缩放', back: '还原缩放' } }
            },
            right: 20,
            top: 5
        },
        backgroundColor: '#ffffff'
    };
    
    mainChart.setOption(option, true);
    
    // 添加点击事件
    mainChart.off('click');
    mainChart.on('click', function(params) {
        if (params.componentType === 'series' && params.data) {
            const year = Math.round(params.data[0]);
            const temp = params.data[1];
            alert(`📅 年份: ${year}\n🌡️ 温度距平: ${temp.toFixed(3)}°C\n📊 相对于1961-1990年气候平均值`);
        }
    });
    
    // 更新统计信息
    updateStatistics(temperatureData, startYear, endYear);
}

// 初始化图表
function initChart() {
    // 加载真实数据
    loadRealData();
    
    const chartDom = document.getElementById('mainChart');
    mainChart = echarts.init(chartDom);
    
    updateChart();
    
    // 监听窗口大小变化
    window.addEventListener('resize', () => mainChart.resize());
    
    // 监听控件变化
    document.getElementById('viewMode').addEventListener('change', updateChart);
    document.getElementById('colorTheme').addEventListener('change', updateChart);
    document.getElementById('yearRange').addEventListener('input', function(e) {
        const value = e.target.value;
        document.getElementById('rangeDisplay').innerText = `1850 - ${value}`;
        updateChart();
    });
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', initChart);