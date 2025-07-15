import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			fontFamily: {
				sans: ['Poppins', 'system-ui', 'sans-serif'],
				display: ['Roboto', 'system-ui', 'sans-serif'],
			},
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				},
				'rain': {
					primary: 'hsl(var(--rain-primary))',
					secondary: 'hsl(var(--rain-secondary))',
				},
				'glass': 'hsl(var(--glass-overlay))',
				'fog': 'hsl(var(--fog-overlay))',
				'cozy': 'hsl(var(--cozy-amber))',
			},
			backgroundImage: {
				'gradient-rain': 'var(--gradient-rain)',
				'gradient-glass': 'var(--gradient-glass)',
				'gradient-accent': 'var(--gradient-accent)',
			},
			boxShadow: {
				'rain': 'var(--shadow-rain)',
				'glass': 'var(--shadow-glass)',
				'cozy': 'var(--shadow-cozy)',
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				},
				'rain-drop': {
					'0%': { transform: 'translateY(-100vh) translateX(0px)', opacity: '0.8' },
					'100%': { transform: 'translateY(100vh) translateX(10px)', opacity: '0' }
				},
				'rain-drop-2': {
					'0%': { transform: 'translateY(-100vh) translateX(0px)', opacity: '0.6' },
					'100%': { transform: 'translateY(100vh) translateX(-5px)', opacity: '0' }
				},
				'fog-drift': {
					'0%': { transform: 'translateX(-100%)', opacity: '0.3' },
					'50%': { opacity: '0.6' },
					'100%': { transform: 'translateX(100%)', opacity: '0.3' }
				},
				'glass-shimmer': {
					'0%': { transform: 'translateX(-100%)' },
					'100%': { transform: 'translateX(100%)' }
				},
				'fade-in-up': {
					'0%': { transform: 'translateY(20px)', opacity: '0' },
					'100%': { transform: 'translateY(0)', opacity: '1' }
				},
				'pulse-cozy': {
					'0%, 100%': { boxShadow: 'var(--shadow-cozy)' },
					'50%': { boxShadow: '0 4px 30px hsl(45 85% 65% / 0.4)' }
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'rain-drop': 'rain-drop 1s linear infinite',
				'rain-drop-2': 'rain-drop-2 0.8s linear infinite',
				'fog-drift': 'fog-drift 20s ease-in-out infinite',
				'glass-shimmer': 'glass-shimmer 2s ease-in-out infinite',
				'fade-in-up': 'fade-in-up 0.6s ease-out',
				'pulse-cozy': 'pulse-cozy 3s ease-in-out infinite'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
