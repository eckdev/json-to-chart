export interface ChartConfig {
  type: 'bar' | 'line' | 'pie' | 'area' | 'scatter';
  xAxis: string;
  yAxis: string[];
  colors: string[];
  title: string;
}

export interface JsonData {
  [key: string]: string | number | boolean | null;
}

export interface ChartData {
  [key: string]: string | number | boolean | null;
}