import React, { useState } from "react";
import "./trips.css";
import { useDispatch, useSelector } from "react-redux";
import { addparticipant } from "../Redux/participantSlice";
import { addchallenge } from "../Redux/challengeSlice";
import Swal from "sweetalert2";

function Trip({ suggestion, ping, setping }) {
  const user = useSelector((state) => state.user.user);
  const challenge = useSelector((state) => state.challenge.challengeList);
  const participants = useSelector(
    (state) => state.participant.participantList
  );
  const dispatch = useDispatch();
  const [newparticipant] = useState({
    id_suggestion: suggestion?._id,
    title_suggestion: suggestion?.Title,
    id_traveler: user?._id,
    name_traveler: user?.name + " " + user?.last_name,
  });
  const myid = user?._id;
  const [newchallenge] = useState({
    id_suggestion: suggestion?._id,
    title_suggestion: suggestion?.Title,
    id_agency: user?._id || myid,
    name_agency: user?.name,
  });

  const suremodal = () => {
    Swal.fire({
      title: "This trip is closed!",
      text: "Try with another one or share a new trip.",
      icon: "warning",
    });
  };
  const minemodal = () => {
    Swal.fire({
      title: "This is your suggestion!",
      text: "You can see more infos about it in your profile.",
      icon: "info",
    });
  };
  const memberin = () => {
    Swal.fire({
      position: "top-end",
      icon: "success",
      title: "You are now member in this trip !",
      showConfirmButton: false,
      timer: 1500,
    });
  };
  return (
    <div className="t-box tour-box-list">
      <figure>
        <img src={suggestion?.img} alt={suggestion?.Title} />
      </figure>
      <div className="tour-content">
        <p className="status">
          <small>{suggestion?.name_voyageur}</small>
          <big
            style={{
              color:
                suggestion?.status === "Done"
                  ? "red"
                  : suggestion?.status === "Pending"
                  ? "green"
                  : suggestion?.status === "On vote"
                  ? "yellow"
                  : "#333",
            }}
          >
            {suggestion?.status} ...
          </big>
        </p>
        <h2>{suggestion?.Title}</h2>
        <p className="description">{suggestion?.description}</p>
        <div className="inner">
          <ul>
            <li>
              <div>
                {" "}
                <img
                  src="http://gfxpartner.com/Frolic/images/icon-date.png"
                  alt="Date"
                />{" "}
                <small>AVAILABLE</small> <span>{suggestion?.date}</span>{" "}
              </div>
            </li>
            <li>
              <div>
                {" "}
                <img
                  src="http://gfxpartner.com/Frolic/images/icon-time.png"
                  alt="Duration"
                />{" "}
                <small>DURATION</small> <span>{suggestion?.duree}</span>{" "}
              </div>
            </li>
            <li>
              <div>
                {" "}
                <img
                  src="http://gfxpartner.com/Frolic/images/icon-tag.png"
                  alt="Budget"
                />{" "}
                <small>Budget</small> <span>{suggestion?.budget}</span>{" "}
              </div>
            </li>
          </ul>
          {user?.category === "voyageur" ? (
            <button
              className={`participate ${
                participants?.some(
                  (p) =>
                    p.id_suggestion === suggestion?._id &&
                    p.id_traveler === user._id
                )
                  ? "member-btn"
                  : suggestion?.id_voyageur === user?._id
                  ? "mysugg"
                  : "participate-btn"
              }`}
              onClick={() => {
                if (suggestion?.status === "Done") {
                  suremodal();
                } else if (suggestion?.id_voyageur === user?._id) {
                  minemodal();
                } else {
                  dispatch(addparticipant(newparticipant));
                  memberin();
                }
                setping((prevPing) => !prevPing);
              }}
            >
              {participants?.some(
                (p) =>
                  p.id_suggestion === suggestion?._id &&
                  p.id_traveler === user._id
              )
                ? "Member"
                : suggestion?.id_voyageur === user?._id
                ? "My Suggestion"
                : "Participate"}
            </button>
          ) : user?.category === "agency" ? (
            <button
              className={`participate ${
                challenge?.some(
                  (ch) =>
                    ch.id_suggestion === suggestion?._id &&
                    ch?.id_agency === user?._id
                )
                  ? "in-btn"
                  : "participate-btn"
              }`}
              onClick={() => {
                if (
                  !challenge?.some(
                    (ch) =>
                      ch.id_suggestion === suggestion?._id &&
                      ch?.id_agency === user?._id
                  )
                ) {
                  dispatch(addchallenge(newchallenge));
                  setping((prevPing) => !prevPing);
                }
              }}
            >
              {challenge?.some(
                (ch) =>
                  ch.id_suggestion === suggestion?._id &&
                  ch?.id_agency === user?._id
              )
                ? "In Competition"
                : "Accept Challenge"}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default Trip;
