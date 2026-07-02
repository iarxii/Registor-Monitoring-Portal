export default function ApplicationLogo({ className = "", alt = "Monitoring Portal logo", ...props }) {
    return (
        <img
            {...props}
            className={className}
            src="/images/gdoh_coa_3d.png"
            alt={alt}
        />
    );
}