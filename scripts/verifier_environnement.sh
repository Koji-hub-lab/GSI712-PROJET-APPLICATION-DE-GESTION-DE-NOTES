#!/bin/bash
# =================================================================
# Script de vérification de l'environnement de développement - ESTLC
# =================================================================

echo "=== Vérification des outils requis pour le projet GSI 712 ==="

# 1. Vérifier Java
if command -v java &>/dev/null; then
    echo "[OK] Java est installé : $(java -version 2>&1 | head -n 1)"
else
    echo "[MANQUANT] Java JDK n'est pas détecté. Veuillez installer OpenJDK 17."
fi

# 2. Vérifier Node.js
if command -v node &>/dev/null; then
    echo "[OK] Node.js est installé : $(node -v)"
else
    echo "[MANQUANT] Node.js n'est pas détecté. Veuillez installer Node.js 18+."
fi

# 3. Vérifier npm
if command -v npm &>/dev/null; then
    echo "[OK] npm est installé : $(npm -v)"
else
    echo "[MANQUANT] npm n'est pas détecté."
fi

echo "=== Fin du diagnostic ==="
