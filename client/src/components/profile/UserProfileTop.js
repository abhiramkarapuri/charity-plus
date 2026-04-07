import React, { useState, useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { getFollowing, getFollowers, follow } from "../../actions/profile";
import { updateAvatar } from "../../actions/auth";
import { connect } from "react-redux";
import ProfileItem from "./ProfileItem";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";

const UserProfileTop = ({
  otherprofile: {
    location,
    website,
    social,
    handle,
    following,
    followers,
    user: { name, avatar, rating, _id },
  },
  id,
  getFollowing,
  getFollowers,
  follow,
  updateAvatar,
  auth,
  profile: { profiles },
}) => {
  const [open, setOpen] = useState(false);
  const [openFollowers, setOpenFollowers] = useState(false);
  const [scroll, setScroll] = useState("paper");
  const fileInputRef = useRef(null);

  const handleClickOpen = (scrollType) => () => {
    setOpen(true);
    setScroll(scrollType);
    getFollowing(id);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleClickFollowersOpen = (scrollType) => () => {
    setOpenFollowers(true);
    setScroll(scrollType);
    getFollowers(id);
  };

  const handleFollowersClose = () => {
    setOpenFollowers(false);
  };

  const onAvatarClick = () => {
    if (auth.isAuthenticated && auth.user._id === _id) {
      fileInputRef.current.click();
    }
  };

  const onFileChange = (e) => {
    if (e.target.files.length > 0) {
      updateAvatar(e.target.files[0]);
    }
  };

  const descriptionElementRef = useRef(null);
  useEffect(() => {
    if (open || openFollowers) {
      const { current: descriptionElement } = descriptionElementRef;
      if (descriptionElement !== null) {
        descriptionElement.focus();
      }
    }
  }, [open, openFollowers]);

  useEffect(() => {
    getFollowing(id);
    getFollowers(id);
  }, [getFollowing, getFollowers, id]);

  return (
    <>
      <div className='profile-top bg-primary p-2'>
        <div style={{ position: "relative" }}>
          <img
            className='round-img'
            src={auth.isAuthenticated && auth.user._id === _id ? auth.user.avatar : avatar}
            alt=''
            onClick={onAvatarClick}
            style={{ cursor: auth.isAuthenticated && auth.user._id === _id ? "pointer" : "default" }}
          />
          {auth.isAuthenticated && auth.user._id === _id && (
            <input
              type='file'
              ref={fileInputRef}
              style={{ display: "none" }}
              onChange={onFileChange}
              accept='image/*'
            />
          )}
        </div>
        <div>
          <h2>{name}</h2>
          <h4>@{handle}</h4>
          <h4>
            <i className='fas fa-star'></i> {rating}
          </h4>
          <h4>
            <i className='fas fa-users'></i> {followers ? followers.length : 0} Followers &nbsp;&nbsp;
            <i className='fas fa-user-friends'></i> {following ? following.length : 0} Following
          </h4>
          <h4 className='my-1'>
            {location && (
              <span>
                <i className='fa fa-map-marker' aria-hidden='true'></i>{" "}
                {location}
              </span>
            )}
          </h4>

          <div className='icons'>
            {website && (
              <a href={website} target='_blank' rel='noopener noreferrer'>
                <i className='fab fa-globe fa-2x'></i>
              </a>
            )}
            {social && social.twitter && (
              <a
                href={social.twitter}
                target='_blank'
                rel='noopener noreferrer'
              >
                <i className='fab fa-twitter fa-2x'></i>
              </a>
            )}
            {social && social.facebook && (
              <a
                href={social.facebook}
                target='_blank'
                rel='noopener noreferrer'
              >
                <i className='fab fa-facebook fa-2x'></i>
              </a>
            )}
            {social && social.linkedin && (
              <a
                href={social.linkedin}
                target='_blank'
                rel='noopener noreferrer'
              >
                <i className='fab fa-linkedin fa-2x'></i>
              </a>
            )}

            {social && social.instagram && (
              <a
                href={social.instagram}
                target='_blank'
                rel='noopener noreferrer'
              >
                <i className='fab fa-instagram fa-2x'></i>
              </a>
            )}
          </div>
        </div>
        <div>
          {auth.isAuthenticated &&
            auth.loading === false &&
            auth.user._id !== _id && (
              <button
                onClick={(e) => follow(id)}
                className='btn btn-dark my-1'
                style={{ width: "160px" }}
              >
                {followers.filter(
                  (item) => item.user.toString() === auth.user._id
                ).length > 0
                  ? "Unfollow"
                  : "Follow"}
              </button>
            )}
          <button
            onClick={handleClickOpen("paper")}
            className='btn btn-dark my-1'
            style={{ width: "160px" }}
          >
            Following
          </button>
          <button
            onClick={handleClickFollowersOpen("paper")}
            className='btn btn-dark my-1'
            style={{ width: "160px" }}
          >
            Followers
          </button>
        </div>
      </div>
      <Dialog
        open={open}
        onClose={handleClose}
        scroll={scroll}
        aria-labelledby='scroll-dialog-title'
        aria-describedby='scroll-dialog-description'
      >
        <DialogTitle id='scroll-dialog-title'>
          {" "}
          Following{" "}
          {following.length > 0 && (
            <span className='comment-count'>{following.length}</span>
          )}
        </DialogTitle>
        <DialogContent dividers={scroll === "paper"}>
          {profiles == null ? (
            <h2>Loading Profiles ...</h2>
          ) : (
            <>
              <div className='profiles'>
                {profiles.length > 0 ? (
                  profiles.map((profile) => (
                    <ProfileItem key={profile._id} profile={profile} />
                  ))
                ) : (
                  <h2>No profiles to display ...</h2>
                )}
              </div>
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Close</Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={openFollowers}
        onClose={handleFollowersClose}
        scroll={scroll}
        aria-labelledby='scroll-dialog-followers-title'
        aria-describedby='scroll-dialog-followers-description'
      >
        <DialogTitle id='scroll-dialog-followers-title'>
          {" "}
          Followers{" "}
          {followers.length > 0 && (
            <span className='comment-count'>{followers.length}</span>
          )}
        </DialogTitle>
        <DialogContent dividers={scroll === "paper"}>
          {profiles == null ? (
            <h2>Loading Profiles ...</h2>
          ) : (
            <>
              <div className='profiles'>
                {profiles.length > 0 ? (
                  profiles.map((profile) => (
                    <ProfileItem key={profile._id} profile={profile} />
                  ))
                ) : (
                  <h2>No profiles to display ...</h2>
                )}
              </div>
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleFollowersClose}>Close</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

UserProfileTop.propTypes = {
  otherprofile: PropTypes.object.isRequired,
  getFollowing: PropTypes.func.isRequired,
  getFollowers: PropTypes.func.isRequired,
  follow: PropTypes.func.isRequired,
  updateAvatar: PropTypes.func.isRequired,
  profile: PropTypes.object.isRequired,
  auth: PropTypes.object.isRequired,
};

const mapStateToProps = (state) => ({
  profile: state.profile,
  auth: state.auth,
});

export default connect(mapStateToProps, {
  getFollowing,
  getFollowers,
  follow,
  updateAvatar,
})(UserProfileTop);
