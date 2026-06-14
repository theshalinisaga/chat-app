const express = require("express");

const router = express.Router();

const supabase =
require("../config/supabase");

router.get(
    "/all-users",
    async (req, res) => {

        try {

            const {
                data,
                error
            } = await supabase
                .from("users")
                .select(
                    "id, username, email"
                );

            if (error) {

                console.log(error);

                return res
                    .status(500)
                    .json(error);
            }

            console.log(
                "ALL USERS:",
                data
            );

            return res
                .status(200)
                .json(data);

        } catch (err) {

            console.log(err);

            return res
                .status(500)
                .json({
                    message:
                    "Server Error"
                });
        }
    }
);

module.exports = router;