using System.Text;

namespace WEB1.Module.Client.Services
{
    /// <summary>
    /// Tipos predefinidos de Skeleton Loader para toda la aplicación.
    /// </summary>
    public enum SkeletonPreset
    {
        /// <summary>Cabecera con buscador + tabla de escritorio + tarjetas móviles.</summary>
        TablePage,
        /// <summary>Dashboard completo: barra de filtros + 4 KPIs + 2 gráficos + tabla.</summary>
        Dashboard,
        /// <summary>Solo métricas del Dashboard al cambiar filtros (KPIs + gráficos + tabla).</summary>
        DashboardMetrics,
        /// <summary>Cuadrícula de tarjetas del menú principal.</summary>
        CardsGrid,
        /// <summary>Vista de módulo con cabecera grande y cuadrícula de interfaces.</summary>
        ModuleView,
        /// <summary>Listado genérico de filas.</summary>
        List,
        /// <summary>Tarjeta centrada de verificación/autorización.</summary>
        AuthCard,
        /// <summary>Indicador compacto inline para botones y acciones en curso.</summary>
        Inline,
        /// <summary>Bloque personalizado con ancho, alto y radio configurables.</summary>
        Custom
    }

    /// <summary>
    /// Helper utilitario para construir dimensiones, variaciones naturales de ancho
    /// y estilos CSS consistentes para el componente <see cref="SkeletonLoader"/>.
    /// </summary>
    public static class SkeletonHelper
    {
        private static readonly int[] CellWidthPattern = { 62, 82, 54, 74, 68, 48, 86, 58, 70 };
        private static readonly int[] BarHeightPattern = { 58, 86, 44, 74, 66 };

        /// <summary>
        /// Devuelve un porcentaje de ancho orgánico para cada celda (evita que todas las filas se vean idénticas).
        /// </summary>
        public static string GetCellWidth(int rowIndex, int colIndex)
        {
            if (colIndex == 0)
            {
                return "46px";
            }

            var idx = Math.Abs((rowIndex * 3 + colIndex * 2) % CellWidthPattern.Length);
            return $"{CellWidthPattern[idx]}%";
        }

        /// <summary>
        /// Devuelve el porcentaje de altura para cada barra en el skeleton del gráfico de barras.
        /// </summary>
        public static string GetBarHeight(int index)
        {
            var idx = Math.Abs(index % BarHeightPattern.Length);
            return $"{BarHeightPattern[idx]}%";
        }

        /// <summary>
        /// Construye el atributo style combinando ancho, alto y borde redondeado opcionales.
        /// </summary>
        public static string BuildStyle(string? width = null, string? height = null, string? borderRadius = null)
        {
            var sb = new StringBuilder();
            if (!string.IsNullOrWhiteSpace(width))
            {
                sb.Append("width: ").Append(width).Append("; ");
            }
            if (!string.IsNullOrWhiteSpace(height))
            {
                sb.Append("height: ").Append(height).Append("; ");
            }
            if (!string.IsNullOrWhiteSpace(borderRadius))
            {
                sb.Append("border-radius: ").Append(borderRadius).Append("; ");
            }
            return sb.ToString().Trim();
        }

        /// <summary>
        /// Devuelve la cantidad recomendada de filas según el tipo de skeleton.
        /// </summary>
        public static int NormalizeRows(int rows, int fallback = 6) => rows > 0 ? rows : fallback;

        /// <summary>
        /// Devuelve la cantidad recomendada de columnas según el tipo de skeleton.
        /// </summary>
        public static int NormalizeColumns(int columns, int fallback = 6) => columns > 0 ? Math.Min(columns, 10) : fallback;
    }
}
