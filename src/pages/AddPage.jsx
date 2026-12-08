import React, { Component } from 'react';
import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import { addNote } from '../utils/local-data';

function AddPageWrapper() {
  const navigate = useNavigate();
  return <AddPage navigate={navigate} />;
}

class AddPage extends Component {
  constructor(props) {
    super(props);

    this.state = {
      title: '',
      body: '',
    };

    this.onTitleChangeHandler = this.onTitleChangeHandler.bind(this);
    this.onInputBodyHandler = this.onInputBodyHandler.bind(this);
    this.onSubmitHandler = this.onSubmitHandler.bind(this);
  }

  onTitleChangeHandler(event) {
    this.setState({
      title: event.target.value,
    });
  }

  onInputBodyHandler(event) {
    this.setState({
      body: event.target.innerHTML,
    });
  }

  onSubmitHandler(event) {
    event.preventDefault();
    addNote(this.state);
    this.props.navigate('/');
  }

  render() {
    return (
      <section className="add-new-page">
        <h2>Tambah Catatan Baru</h2>
        <form className="add-new-page__input" onSubmit={this.onSubmitHandler}>
          <input
            className="add-new-page__input__title"
            type="text"
            placeholder="Judul catatan..."
            value={this.state.title}
            onChange={this.onTitleChangeHandler}
            required
          />
          <div
            className="add-new-page__input__body"
            data-placeholder="Tuliskan catatan di sini..."
            contentEditable
            onInput={this.onInputBodyHandler}
          />
        <div className="add-new-page__action">
          <button className="action" type="submit" title="Simpan">
            <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><polyline points="20 6 9 17 4 12"></polyline></svg>
          </button>
        </div>
        </form>
      </section>
    );
  }
}

AddPage.propTypes = {
  navigate: PropTypes.func.isRequired,
};

export default AddPageWrapper;