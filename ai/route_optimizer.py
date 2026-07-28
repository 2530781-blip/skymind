"""
Simple route optimizer stub.

This module is a placeholder for future TSP/graph-based route optimization.
"""

def optimize_route(waypoints, objective='shortest'):
    """Return a naive ordering of waypoints. Replace with proper optimizer."""
    # waypoints: list of {'lat':..., 'lng':...}
    return list(waypoints)

if __name__ == '__main__':
    sample = [{'lat':51.5,'lng':-0.1},{'lat':51.506,'lng':-0.08}]
    print(optimize_route(sample))
