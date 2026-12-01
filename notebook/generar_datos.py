import pandas as pd
import numpy as np

np.random.seed(42)
n = 500

ingresos = np.random.randint(1200, 8000, n)
monto = np.random.randint(1000, 30000, n)
antiguedad = np.random.randint(1, 120, n)
historial = np.random.choice([0, 1, 2], n, p=[0.2, 0.4, 0.4])
cuota_ingreso = np.round(np.random.uniform(0.05, 0.6, n), 2)

score = (
    0.0003 * ingresos
    - 0.0001 * monto
    + 0.01 * antiguedad
    + 0.8 * historial
    - 4 * cuota_ingreso
    + np.random.normal(0, 0.3, n)
)
aprobado = (score > 0).astype(int)

pd.DataFrame({
    "ingresos": ingresos,
    "monto": monto,
    "antiguedad": antiguedad,
    "historial": historial,
    "cuota_ingreso": cuota_ingreso,
    "aprobado": aprobado,
}).to_csv("creditos.csv", index=False)
print("creditos.csv generado")