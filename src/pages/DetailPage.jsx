import React, { Component } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import parser from 'html-react-parser';
import { getNote, deleteNote, archiveNote, unarchiveNote } from '../utils/local-data';
import { showFormattedDate } from '../utils/index';
import { MdOutlineArchive, MdOutlineUnarchive, MdDeleteOutline } from 'react-icons/md';

function DetailPageWrapper() {
  const { id } = useParams();
  const navigate = useNavigate();

  return <DetailPage id={id} navigate={navigate} />;
}

class DetailPage extends Component {
  constructor(props) {
    super(props);

    this.state = {
      note: getNote(props.id),
    };

    this.onDeleteHandler = this.onDeleteHandler.bind(this);
    this.onArchiveHandler = this.onArchiveHandler.bind(this);
    this.onUnarchiveHandler = this.onUnarchiveHandler.bind(this);
  }

  onDeleteHandler() {
    deleteNote(this.props.id);
    this.props.navigate('/');
  }

  onArchiveHandler() {
    archiveNote(this.props.id);
    this.props.navigate('/');
  }

  onUnarchiveHandler() {
    unarchiveNote(this.props.id);
    this.props.navigate('/archives');
  }

  render() {
    if (!this.state.note) {
      return (
        <section className="detail-page">
          <p>Catatan tidak ditemukan!</p>
        </section>
      );
    }

    const { title, createdAt, body, archived } = this.state.note;

    return (
      <section className="detail-page">
        <h3 className="detail-page__title">{title}</h3>
        <p className="detail-page__createdAt">{showFormattedDate(createdAt)}</p>
        <div className="detail-page__body">{parser(body)}</div>
        <div className="detail-page__action">
          {archived ? (
            <button
              className="action"
              type="button"
              title="Aktifkan"
              onClick={this.onUnarchiveHandler}
            >
              <MdOutlineUnarchive />
            </button>
          ) : (
            <button
              className="action"
              type="button"
              title="Arsipkan"
              onClick={this.onArchiveHandler}
            >
              <MdOutlineArchive />
            </button>
          )}
          <button
            className="action"
            type="button"
            title="Hapus"
            onClick={this.onDeleteHandler}
          >
            <MdDeleteOutline />
          </button>
        </div>
      </section>
    );
  }
}

DetailPage.propTypes = {
  id: PropTypes.string.isRequired,
  navigate: PropTypes.func.isRequired,
};

export default DetailPageWrapper;