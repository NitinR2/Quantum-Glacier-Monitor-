// Gravitational Constant in N*m^2/kg^2
export const G = 6.674e-11;

// Conversion factor: m/s^2 to MicroGal (10^8)
// 1 m/s^2 = 100 Gal
// 1 Gal = 1,000,000 uGal
// Total factor = 100 * 1,000,000 = 10^8
export const M_S2_TO_MICROGAL = 1e8;

export const DEFAULT_DENSITY = 900; // kg/m^3
export const DEFAULT_HEIGHT_CHANGE = -1.0; // m

// Quantum Sensor Constants
export const QUANTUM_T = 1.0; // seconds (Time of flight)
export const QUANTUM_K = 2.0; // unitless scale factor

export const PYTHON_SCRIPT_TEMPLATE = `import math

def calculate_delta_g(height_change_m, density_kg_m3):
    """
    Calculates the change in gravitational acceleration using the 
    Bouguer plate approximation.
    
    Formula: delta_g = 2 * pi * G * rho * h
    """
    G = 6.674e-11  # Nm^2/kg^2 (Gravitational Constant)
    
    # Calculate in SI units (m/s^2)
    delta_g_si = 2 * math.pi * G * density_kg_m3 * height_change_m
    return delta_g_si

def calculate_quantum_phase_shift(delta_g_si):
    """
    Models the phase shift in a cold-atom gravity sensor.
    
    Formula: delta_phi = k * delta_g * T^2
    """
    # Sensor Parameters
    T = 1.0  # s (Effective time of flight)
    k = 2.0  # Unitless scale factor (related to laser k and atomic mass)
    
    delta_phi = k * delta_g_si * (T ** 2)
    return delta_phi

def main():
    # Parameters
    RHO_ICE = 900.0  # kg/m^3 (Ice Density)
    HEIGHT_CHANGE = -1.0  # m (Height Change)

    print(f"--- Parameters ---")
    print(f"Ice Density: {RHO_ICE} kg/m^3")
    print(f"Height Change: {HEIGHT_CHANGE} m")

    # 1. Calculate Delta g in SI units
    delta_g = calculate_delta_g(HEIGHT_CHANGE, RHO_ICE)

    # Convert to microgals for reference
    delta_g_microgal = delta_g * 1e8

    print(f"\\n--- Gravity Change ---")
    print(f"Delta g (SI): {delta_g:.4e} m/s^2")
    print(f"Delta g (µGal): {delta_g_microgal:.4f} µGal")

    # 2. Calculate Quantum Phase Shift
    phase_shift = calculate_quantum_phase_shift(delta_g)

    print(f"\\n--- Quantum Sensor Model ---")
    print(f"Phase Shift (ΔΦ): {phase_shift:.4e} rad")
    print("# Note: A larger phase shift magnitude makes the signal easier to measure with the quantum sensor.")

if __name__ == "__main__":
    main()
`;

export const QUANTUM_VIZ_SCRIPT = `import matplotlib.pyplot as plt
import numpy as np

def visualize_quantum_advantage():
    """
    Visualizes the sensitivity difference between Classical and Quantum sensors
    in the context of detecting glacier mass loss.
    """
    # --- 1. Define Data ---
    # Thresholds (Noise Floors) in ngal
    # 100 ngal = 0.1 microGal (Classical Satellite/Gravimeter)
    noise_floor_classical = 100.0   
    
    # 10 ngal = 0.01 microGal (Quantum Cold-Atom Interferometer)
    # Represents a 10x improvement in precision
    noise_floor_quantum = 10.0      
    
    # Glacier Mass Loss Signal (calculated previously)
    # 37.7 microGal = 37,700 ngal
    # Absolute value used for magnitude comparison
    glacier_signal = 37700.0

    # --- 2. Setup Plot ---
    fig, ax = plt.subplots(figsize=(12, 6))
    
    # Y-axis categories
    systems = ['Quantum Sensor', 'Classical Sensor']
    y_pos = np.arange(len(systems))
    
    # X-axis is Signal Strength (ngal) - using Log Scale due to large dynamic range
    ax.set_xscale('log')
    # Set limits to frame the data well (1 ngal to 100,000 ngal)
    ax.set_xlim(1, 100000)
    
    # --- 3. Plot Thresholds (Noise Floors) ---
    # We plot vertical lines at the noise floor for each system.
    # Everything to the RIGHT of the line is detectable.
    
    # Quantum Noise Line
    ax.barh(0, noise_floor_quantum, height=0.4, color='indigo', alpha=0.1)
    ax.vlines(noise_floor_quantum, -0.4, 0.4, colors='indigo', linestyles='solid', linewidth=3, label='Quantum Floor (10 ngal)')
    
    # Classical Noise Line
    ax.barh(1, noise_floor_classical, height=0.4, color='gray', alpha=0.1)
    ax.vlines(noise_floor_classical, 0.6, 1.4, colors='gray', linestyles='solid', linewidth=3, label='Classical Floor (100 ngal)')

    # --- 4. Plot Glacier Signal ---
    # Single vertical line across the whole graph representing the physical signal
    ax.axvline(x=glacier_signal, color='red', linestyle='--', linewidth=2, label=f'Glacier Signal ({glacier_signal:,.0f} ngal)')
    
    # --- 5. Annotations ---
    # Label the Thresholds
    ax.text(noise_floor_quantum, -0.45, f' {noise_floor_quantum} ngal', 
            va='top', ha='center', color='indigo', fontweight='bold', fontsize=10)
            
    ax.text(noise_floor_classical, 0.55, f' {noise_floor_classical} ngal', 
            va='bottom', ha='center', color='gray', fontweight='bold', fontsize=10)
            
    # Label the Signal
    ax.text(glacier_signal, -0.6, f' Strong Signal\\n {glacier_signal:,.0f} ngal', 
            va='top', ha='center', color='red', fontweight='bold')

    # --- 6. Formatting ---
    ax.set_yticks(y_pos)
    ax.set_yticklabels(systems, fontsize=12, fontweight='bold')
    ax.invert_yaxis()  # Put Quantum on top for emphasis
    
    ax.set_xlabel('Signal Strength (ngal) - Log Scale', fontsize=12)
    ax.set_ylabel('Detection System', fontsize=12)
    ax.set_title('Quantum Advantage: Resolving Future Glacier Mass Loss', fontsize=14, pad=20, fontweight='bold')
    
    # Add grid for readability
    ax.grid(True, which="both", ls="-", alpha=0.15)
    
    # Add explanatory legend/box
    textstr = (
        "INTERPRETATION:\\n"
        "The red dashed line is the signal from losing 1m of ice.\\n"
        "Both sensors can detect this massive loss easily.\\n"
        "HOWEVER, the Quantum Sensor (Indigo) has a much lower\\n"
        "noise floor (10 ngal), allowing it to detect changes\\n"
        "10x smaller than the Classical Sensor (Gray)."
    )
    props = dict(boxstyle='round', facecolor='white', alpha=0.9, edgecolor='lightgray')
    ax.text(0.02, 0.05, textstr, transform=ax.transAxes, fontsize=10,
            verticalalignment='bottom', bbox=props, fontname='monospace')

    plt.tight_layout()
    plt.show()

if __name__ == "__main__":
    visualize_quantum_advantage()
`;