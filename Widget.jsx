import React from "react";

export default class Widget extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      count: props.startCount || 0,
      name: props.name || "",
      items: Array.isArray(props.items) ? props.items : [],
      loading: false,
      error: null,
      filter: "",
      selectedId: null,
      showDetails: true,
    };

    this.handleInc = this.handleInc.bind(this);
    this.handleDec = this.handleDec.bind(this);
    this.handleNameChange = this.handleNameChange.bind(this);
    this.handleToggleDetails = this.handleToggleDetails.bind(this);
    this.handleFilterChange = this.handleFilterChange.bind(this);
    this.handleSelect = this.handleSelect.bind(this);
  }

  componentDidMount() {
    if (this.props.autoLoad) {
      this.setState({ loading: true });
      setTimeout(() => {
        if (this.props.failLoad) {
          this.setState({ loading: false, error: "Failed to load" });
        } else {
          const extra = this.props.extraItem ? [this.props.extraItem] : [];
          this.setState({
            loading: false,
            error: null,
            items: this.state.items.concat(extra),
          });
        }
      }, 300);
    }
  }

  componentDidUpdate(prevProps) {
    if (prevProps.items !== this.props.items) {
      this.setState({ items: this.props.items || [] });
    }
  }

  handleInc() {
    this.setState({ count: this.state.count + 1 });
  }

  handleDec() {
    this.setState({ count: this.state.count - 1 });
  }

  handleNameChange(e) {
    this.setState({ name: e.target.value });
  }

  handleToggleDetails() {
    this.setState({ showDetails: !this.state.showDetails });
  }

  handleFilterChange(e) {
    this.setState({ filter: e.target.value });
  }

  handleSelect(id) {
    this.setState({ selectedId: id });
  }

  render() {
    const title = this.props.title || "Ugly Widget";
    const { count, name, items, loading, error, filter, selectedId, showDetails } = this.state;

    const filteredItems = items.filter((it) => {
      if (!filter) return true;
      if (!it || !it.label) return false;
      return it.label.toLowerCase().indexOf(filter.toLowerCase()) >= 0;
    });

    const selected = filteredItems.find((it) => it && it.id === selectedId);

    return (
      <div style={{ border: "3px dashed #999", padding: 12, margin: 8 }}>
        <h3 style={{ margin: 0, textTransform: "uppercase" }}>{title}</h3>

        <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
          <button onClick={this.handleDec}>-</button>
          <span style={{ fontWeight: "bold" }}>{count}</span>
          <button onClick={this.handleInc}>+</button>
        </div>

        <div style={{ marginTop: 8 }}>
          <label>
            Name:
            <input
              value={name}
              onChange={this.handleNameChange}
              placeholder="type here"
              style={{ marginLeft: 6 }}
            />
          </label>
        </div>

        <div style={{ marginTop: 8 }}>
          <label>
            Filter:
            <input
              value={filter}
              onChange={this.handleFilterChange}
              placeholder="filter items"
              style={{ marginLeft: 6 }}
            />
          </label>
          <button onClick={this.handleToggleDetails} style={{ marginLeft: 6 }}>
            {showDetails ? "Hide" : "Show"} details
          </button>
        </div>

        {loading && <p>Loading...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}

        <ul style={{ paddingLeft: 18 }}>
          {filteredItems.map((it, idx) => (
            <li
              key={it && it.id ? it.id : idx}
              onClick={() => this.handleSelect(it && it.id)}
              style={{ cursor: "pointer", background: it && it.id === selectedId ? "#ffe" : "transparent" }}
            >
              {it && it.label ? it.label : "(no label)"}
            </li>
          ))}
        </ul>

        {showDetails && (
          <div style={{ background: "#f2f2f2", padding: 8 }}>
            <div>Selected: {selected ? selected.label : "none"}</div>
            <div>Raw count: {count}</div>
            <div>Upper name: {name.toUpperCase()}</div>
            <div>Items total: {items.length}</div>
          </div>
        )}
      </div>
    );
  }
}
