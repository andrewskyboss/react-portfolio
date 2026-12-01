function PrimaryButton({ btnprimary }) {
    return <div className="btn primarybtn">
        <a href="{btnprimary.url}" alt={btnprimary.title} target="_blank" title="{btnprimary.hovertext}">{btnprimary.title}</a>
    </div>
}

export default PrimaryButton