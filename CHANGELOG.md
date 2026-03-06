# Changelog

All notable changes to NotAUI will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0] - 2025-06-21

### Added

-   **New Components:**

    -   `FileUpload` - File upload component with drag & drop support, multiple file selection, and progress indicators
    -   `Rating` - Star rating component with precision support (0.1 to 1.0), hover effects, and customizable max stars
    -   `Markdown` - Comprehensive markdown parser supporting headings, lists, tables, code blocks, images, links, and more
    -   `Container` - Layout container with responsive breakpoints and customizable max-width
    -   `Stack` - Vertical layout component with flexible spacing and alignment options
    -   `Flex` - Flexible layout component supporting all flexbox properties with responsive design
    -   `Grid` - CSS Grid layout component with customizable columns, rows, and spacing

-   **Enhanced Components:**
    -   Existing components now follow consistent API patterns
    -   Improved TypeScript support across all components
    -   Better theme integration with CSS variables

### Changed

-   **Project Structure:**
    -   Moved Storybook files to component directories for better organization
    -   Updated category system: merged Input and Pickers into unified Form category

### Improved

-   Enhanced developer experience with better component organization
-   Consistent prop naming and type definitions across all components
-   Improved documentation and examples in Storybook

### Breaking Changes

-   Category reorganization may affect imports (Input/Pickers → Form)

## [1.2.0] - 2025-06-14

### Added

-   **New Components:**
    -   `Viewer` - Developer debugging component for data inspection with syntax highlighting, copy functionality, line numbers, and custom indentation support
    -   `Alert` - Toast-style notification component with auto-close functionality, multiple color variants, and smooth animations
-   **Enhanced Theme System:**
    -   Added `--color-info` variable for info variant styling
    -   Added gradient background variables (`--linear-info-bg`, `--linear-success-bg`, etc.) for Alert component
    -   Added `--font-family-mono` variable for monospace typography
    -   Added `--avatar-size-*` variables for consistent Avatar sizing
    -   Automatic dark mode support with `@media (prefers-color-scheme: dark)`
-   **Utility Classes:**
    -   Comprehensive utility class system (`utils.css`) for rapid development
    -   Spacing utilities: `m-*`, `p-*`, `mt-*`, `ml-*`, etc. with all size variants
    -   Color utilities: `text-*`, `bg-*` for theme-aware coloring
    -   Typography utilities: `text-*` for font sizes and `font-mono`
-   **Developer Experience:**
    -   Enhanced copy functionality in Viewer with visual feedback
    -   Support for Date and RegExp objects in data formatting
    -   Improved error handling and type safety

### Changed

-   **Viewer Component Features:**
    -   Advanced data formatting with support for nested objects and arrays
    -   Customizable indentation (numeric or tab-based)
    -   Real-time copy status feedback with automatic reset
    -   Line-by-line display for better readability
-   **Alert Component Features:**
    -   Beautiful gradient backgrounds with theme integration
    -   Slide-in animations and smooth transitions
    -   Configurable auto-close with custom duration
    -   Support for custom icons and titles
    -   Optimized contrast for both light and dark modes

### Improved

-   Enhanced dark mode experience with better contrast ratios
-   More comprehensive CSS Variables coverage across the theme system
-   Better developer ergonomics with debugging utilities
-   Consistent API patterns following established component conventions
-   Improved accessibility with proper focus management and ARIA support

## [1.1.0] - 2025-06-12

### Added

-   **New Components:**
    -   `Slider` - Range input component with custom styling and smooth animations
    -   `ColorPicker` - Color selection component with intuitive disabled state visualization
    -   `DatePicker` - Date selection component with min/max range validation and auto-formatting
-   **Enhanced Theme System:**
    -   Complete CSS Variables integration across all components
    -   Full dark mode support for all components
    -   Added spacing variables (`--spacing-xs`, `--spacing-sm`, `--spacing-md`, `--spacing-lg`, `--spacing-xl`)
    -   Added font size variables (`--font-size-sm`, `--font-size-base`, `--font-size-lg`)
    -   Added border and surface color variables
-   **Developer Experience:**
    -   Introduced `BothError` class for consistent error handling across components
    -   Enhanced type safety with stricter prop validation
    -   Complete Storybook coverage for all new components

### Changed

-   **All existing components updated to use CSS Variables:**
    -   `Button` - Now uses theme colors and spacing
    -   `Input` - Enhanced with consistent styling and focus states
    -   `Checkbox` - Custom styled with improved accessibility
    -   `RadioGroup` - Custom radio buttons with theme integration
    -   `Select` - Enhanced styling with better disabled states
    -   `Switch` - Improved animations and disabled state with X indicator
    -   `TextArea` - Consistent with Input styling and behavior
    -   `Badge` - Theme-aware colors and spacing
    -   `Avatar` - Enhanced hover effects and theme integration
    -   `Divider` - Theme-aware border colors
    -   `Card` - Complete redesign with Header/Body/Footer subcomponents

### Improved

-   Consistent disabled states across all form components
-   Better focus indicators with theme-aware colors
-   Smooth transitions and hover effects
-   Enhanced accessibility with proper ARIA attributes
-   Unified API design patterns across all components

## [1.0.0] - 2025-XX-XX

### Initial Release

-   Initial release of NotAUI
-   Basic components: Button, Input, Checkbox, RadioGroup, Select, Switch, TextArea, Badge, Avatar, Divider, Card
-   CSS-based theming system
-   TypeScript support
-   Storybook integration
