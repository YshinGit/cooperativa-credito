import pandas as pd, json
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler

df = pd.read_csv("creditos.csv")
features = ["ingresos", "monto", "antiguedad", "historial", "cuota_ingreso"]
X = df[features].values
y = df["aprobado"].values

scaler = StandardScaler().fit(X)
model = LogisticRegression(max_iter=1000).fit(scaler.transform(X), y)

modelo = {
    "features": features,
    "means": scaler.mean_.tolist(),
    "stds": scaler.scale_.tolist(),
    "intercept": float(model.intercept_[0]),
    "weights": model.coef_[0].tolist(),
}
json.dump(modelo, open("../src/ml/modelo.json", "w"), indent=2)
print("modelo.json exportado")
print("Pesos:", modelo["weights"])