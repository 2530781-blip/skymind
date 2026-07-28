"""
Lightweight battery prediction stub for SkyMind.
Replace with a proper model and dataset when available.
"""

def predict_battery_usage(distance_meters, payload_kg=0.0, wind_m_s=0.0):
    # Very rough heuristic: base consumption per meter + payload/wind factors
    base_per_meter = 0.00002  # battery fraction per meter
    payload_factor = 1.0 + payload_kg * 0.02
    wind_factor = 1.0 + abs(wind_m_s) * 0.01
    usage = distance_meters * base_per_meter * payload_factor * wind_factor
    return min(max(usage, 0.0), 1.0)

if __name__ == '__main__':
    print(predict_battery_usage(1000, payload_kg=0.5, wind_m_s=3.0))
